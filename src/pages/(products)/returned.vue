<script setup>
import { ref,onMounted } from 'vue'

import { useCategory } from "@/composables/category/category.js";

 import {useProduct} from "@/composables/(product)/product.js";
import dayjs from "dayjs";

 import {useReturn} from "@/composables/return/return.js";

 let  {
        returns,
        filteredCategory,
        selectedProduct,
        returnedQuantity,
        buyerPhone,
        returnProduct,
        fetchReturns,
        editReturn,
        deleteReturn,
        edit_quantity, 
        edit_phone, 
        showEditModel, 
        updateReturn
     } = useReturn();

  let {
    products,
    fetchProducts,
  } = useProduct();

const {
    categories,
    fetchCategories,
     } = useCategory();

  const headers = [
    { title: "Time Returned", value: "created_at", sortable: true },
    { title: "Buyer Phone", value: "buyer_phone", sortable: true },
    { title: "Quantity", value: "quantity", sortable: true },
    { title: "Selling Price", value: "selling_price", sortable: true },
    { title: "Total Cost", value: "total_cost", sortable: true },
    { title: "Times Product Has Been Returned", value: "total_number_this_product_returned", sortable: true },
    { title: "Total Return Cost ", value: "total_cost_for_all_returned", sortable: true },
    { title: "Action ", value: "actions", sortable: false },  
  ];

 

  
  let filterProductByCategory = computed( ()=>{

    if(!filteredCategory.value) return [];

        return products.value.filter( (product)=>{
          return product.category_id === filteredCategory.value
        });
  })

const search = ref("");
const items = ref([]);

onMounted( async ()=>{
    await fetchCategories();
     await fetchProducts();
      await fetchReturns();
})


</script>


<template>
      <!-- Header -->
   <v-card class="pa-4 my-3" elevation="8">
      <v-card-title class="d-flex justify-space-between align-center">
            <div class="text-h6 font-weight-bold">
                Products Returned
            </div>
        </v-card-title>
    </v-card>

    <v-card >
        <v-form class="my-4">
            <v-row justify="center">
                <v-col cols="12" md="10">
                      <v-select
                            v-model="filteredCategory"
                            label="Select Item Category To Filter With"
                            variant="outlined"
                            chips
                            :items="categories"
                            item-title="categoryName"
                            item-value="id"
                            :disable="!filteredCategory"
                         />
                </v-col>

                <v-col cols="12" md="10">
                      <v-select
                        v-model="selectedProduct"
                       label="Select product name"
                       variant="outlined"
                       :items="filterProductByCategory"
                       item-title="name"
                       item-value = "id"
                       chips
                       :disable="!selectedProduct"
                     />
                </v-col>

                <v-col cols="12" md="10">
                      <v-number-input
                        v-model="returnedQuantity"
                       label="Set Quantity returned"
                       variant="outlined"
                       min="0"
                     />
                </v-col>

                <v-col cols="12" md="10">
                      <v-text-field
                         v-model="buyerPhone"
                         label="Input Buyer Phone"
                         variant="outlined"
                     />
                </v-col>
            </v-row>
           
            <v-row justify="center">
                <v-col cols="12" md="5">
                    <v-btn 
                        @click.prevent="returnProduct"
                        class="w-100"
                        color="primary"
                        type="submit"
                        variant="flat"
                        prepend-inner-icon="mdi-plus">
                        Add To Returned
                </v-btn>
                </v-col>
            </v-row>
            
        </v-form>
    </v-card>

    <v-card>
        <v-card-title class="text-center">
            List Of Returned Items
        </v-card-title>

        <v-card-text>
            <v-text-field
            prepend-inner-icon="mdi-magnify"
            label="search item"
            v-model="search"
            variant="outlined"
            color="primary"/>
        </v-card-text>

       <v-data-table
        :headers="headers"
        :items="returns"
        :search="search"
        >
        <template #item.created_at="{ item }">
              {{ dayjs(item.created_at).format("DD MMM YYYY, h:mm ") }}
        </template>

        <template #item.actions="{ item }">
            <div class="d-flex flex-row">
                 <v-btn 
                    @click="deleteReturn(item.id)" 
                    color="white" 
                    class="bg-warning ma-2" 
                    prepend-icon="mdi-delete">
                    Del
                 </v-btn>

                 <v-btn 
                    @click="editReturn(item)" 
                    color="white" 
                    class="bg-success ma-2" 
                    prepend-icon="mdi-pencil">
                    Edit
                 </v-btn>
            </div>
        </template>
        </v-data-table>
    </v-card>

    <v-dialog v-model="showEditModel" max-width="600" >
        <v-card >
            <v-card-title class="fw-bold text-center">Edit Return</v-card-title>

            <div class="ma-4">
            <v-text-field
                v-model="edit_quantity"
                type="number"
                variant="outlined"
                label="Edit Quantity"
            />

            <v-text-field
                v-model="edit_phone"
                type="text"
                variant="outlined"
                label="Edit Phone"
            />
         </div>

        <v-card-actions class=" d-flex justify-content-end ">
             <div class="d-flex flex-row ">
                <v-btn 
                    @click="showEditModel = false"
                    prepend-icon="mdi-close"
                    class="bg-warning ma-2"
                    variant="outlined"
                >
                    Close
                </v-btn>  
             
                <v-btn 
                    @click="updateReturn"
                    class="bg-secondary ma-2"
                    prepend-icon="mdi-update"
                    variant="outlined"
                >
                    Update
                </v-btn>  
         </div>
        </v-card-actions>
      </v-card>
    </v-dialog>
</template>