<script setup>
  import { ref,onMounted } from 'vue';

  import {useProduct} from "@/composables/(product)/product.js";

  import { useCategory } from "@/composables/category/category.js";

const {
    name,
    categories,
    fetchCategories,
 } = useCategory();

  let {
    products,
    fetchProducts,
    deleteProduct,
    editProduct, 
    edit_category_id,
      edit_name,
      edit_purchasingPrice,
      edit_sellingPrice,
      edit_size,
      edit_quantity,
      edit_description,
      edit_supplier,
      edit_amountPaidToSupplier,
      edit_image,
      showEditDialog,
      edit_id,
      uploadEditedImage,
      updateProduct,
  } = useProduct();
  
  const headers = [
  { title: "Id", value: "id", sortable: true },
  { title: "Name", value: "name", sortable: true },
  { title: "Quantity", value: "quantity", sortable: true },
  { title: "Purchasing Price", value: "purchasingPrice", sortable: true },
  { title: "Selling Price", value: "sellingPrice", sortable: true },

  { title: "Current Stock Value", value: "totalExpense", sortable: true },
  { title: "Total Sales Estimate", value: "totalSalesEstimate", sortable: true },
  { title: "Profit Estimate", value: "profitEstimate", sortable: true },

  { title: "Amount Paid To Supplier", value: "amountPaidToSupplier", sortable: true },
  { title: "Size", value: "size", sortable: true },
  { title: "Stock", value: "stock_status", sortable: true },
  { title: "Description", value: "description", sortable: true },
  { title: "Image", value: "image_url", sortable: false },
  { title: "Actions", value: "actions", sortable: false },
];

  
  const search = ref("");
  const items = products;

  onMounted( async ()=>{
    await fetchProducts();
    await  fetchCategories();
  });
  </script>
  
  <template>
     <!-- Header -->
   <v-card class="pa-4 my-3" elevation="8">
      <v-card-title class="d-flex justify-space-between align-center">

         <div class="d-flex align-center flex-grow-1">
            <div class="text-h6 font-weight-bold mx-1">
            Stock Management
            </div>

            <v-btn
            to="/add"
            class="px-2"
            prepend-icon="mdi-plus"
            color="primary"
            variant="flat"
            >
            Add Product
            </v-btn>
          </div> 
        </v-card-title>
    </v-card>
  
    <v-row class="my-4" justify="center">
      <v-col cols="12" md="10">
        <v-text-field
          v-model.trim="search"
          clearable
          hint="Search for item using item id, name, or category"
          label="Search Item"
          variant="outlined"
          prepend-inner-icon="mdi-magnify"
        >
        </v-text-field>
      </v-col>
    </v-row>
  
    <v-data-table
      :headers="headers"
      :items="items"
      :search="search"
      dense
    >
      <template #item.image_url="{ item }">
        <v-img :src="item.image_url" height="200" width="150" class="ma-1" contain />
      </template>

      <template #item.actions="{ item }">
      <div class="d-flex flex-row">
        <v-btn
          prepend-icon="mdi-delete"
          color="warning"
          class="ma-2"
          variant="outlined"
          @click="deleteProduct(item.id)"
        >
          Del
        </v-btn>

        <v-btn
          prepend-icon="mdi-pencil"
          color="info"
          class="ma-2"
          variant="outlined"
          @click="editProduct(item)"
        >
          Edit
        </v-btn>
      </div>
    </template>
    </v-data-table>

    <v-row justify="center">
      <v-col cols="12" md="6">
        <v-dialog v-model="showEditDialog">
          <v-card>
            <v-card-title class="text-center">Edit Product</v-card-title>
               <!-- form -->
                       <v-form @submit.prevent="updateProduct(edit_id)">
                          <v-row justify="between" class="pa-4">
                              <v-col cols="12" md="6">
                                  <v-text-field
                                  clearable
                                  v-model="edit_name"
                                  variant="outlined"
                                  type="text"
                                  label="Product Name">
                                  </v-text-field>  
                              </v-col>
              
                              <v-col cols="12" md="6">
                                  <v-text-field
                                  clearable
                                  variant="outlined"
                                  v-model="edit_supplier"
                                  type="text"
                                  label="Supplier Name">
                                  </v-text-field>  
                              </v-col>
              
                              <v-col cols="12" md="6">
                                  <v-text-field
                                  clearable
                                  variant="outlined"
                                  v-model="edit_size"
                                  type="text"
                                  hint="Enter the size of item ,accepts numbers and statement"
                                  label="Product Size">
                                  </v-text-field>  
                              </v-col>
              
                              <v-col cols="12" md="6">
                                  <v-number-input
                                  clearable
                                  variant="outlined"
                                  v-model="edit_purchasingPrice"
                                  min="0"
                                   hint="This is the price per unit item"
                                  label="Purchasing Price">
                                  </v-number-input> 
                              </v-col>
              
                              <v-col cols="12" md="6">
                                  <v-number-input
                                  clearable
                                  variant="outlined"
                                  v-model="edit_sellingPrice"
                                  hint="This is the price per unit item"
                                  min="0"
                                  label="Selling Price">
                                  </v-number-input> 
                              </v-col>
              
                              <v-col cols="12" md="6">
                                  <v-number-input
                                  clearable
                                  variant="outlined"
                                  min="0"
                                  v-model="edit_quantity"
                                  label="Product Quanity">
                                  </v-number-input> 
                              </v-col>
              
                              <v-col cols="12" md="6">
                                 <v-file-input
                                 label="Select file"
                                 @change="uploadEditedImage"
                                 variant="outlined"
                                 clearable
                                 >
                                 </v-file-input> 
                              </v-col>
              
                              <v-col cols="12" md="6">
                                  <v-select
                                      v-model="edit_category_id"
                                      :items="categories"
                                      item-title="categoryName"
                                      item-value="id"
                                      variant="outlined"
                                      clearable
                                      chips
                                      label="Select Product Category"
                                  />
                                  </v-col>
              
                              <v-col cols="12" md="12">
                                  <v-number-input
                                  v-model="edit_amountPaidToSupplier"
                                  clearable
                                  variant="outlined"
                                  min="0"
                                  label="Total Amount Paid To supplier">
                                  </v-number-input> 
                              </v-col>
              
                              <v-col cols="12" md="12"> 
                                  <v-textarea
                                  clearable
                                  variant="outlined"
                                  type="text"
                                  v-model="edit_description"
                                  label="Product Brief Description">
                                  </v-textarea> 
                              </v-col>
              
                          </v-row>
              
                          <v-row justify="center" class="pa-6" >
                              <v-col cols="12" md="6">
                                  <v-btn variant="outlined"
                                   type="submit"
                                   class="w-100 "
                                   color="info"
                                    prepend-icon="mdi-plus">
                                    Update Product
                                  </v-btn>
                              </v-col>
                          </v-row>
                       </v-form>

          </v-card>
        </v-dialog>
      </v-col>
    </v-row>
  </template>
  