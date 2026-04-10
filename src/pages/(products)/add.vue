<script setup>
import {ref,onMounted} from "vue";

import { useCategory } from "@/composables/category/category.js";

const { categories,fetchCategories} = useCategory();


import { useProduct } from "@/composables/(product)/product.js";

const {
  category_id,
  name,
  quantity,
  purchasingPrice,
  sellingPrice,
  size,
  description,
  supplier,
  amountPaidToSupplier,
  imageUpload,
  addProduct,
} = useProduct();

onMounted( async ()=>{
    await fetchCategories();
});


</script>

<template>
     <!-- Header -->
   <v-card class="pa-4 my-3" elevation="8">
      <v-card-title class="text-center text-dark fw-bolder">
        Add Product Form
    </v-card-title>

        <!-- form -->
         <v-form @submit.prevent="addProduct">
            <v-row justify="between" class="pa-4">
                <v-col cols="12" md="6">
                    <v-text-field
                    clearable
                    v-model="name"
                    variant="outlined"
                    type="text"
                    label="Product Name">
                    </v-text-field>  
                </v-col>

                <v-col cols="12" md="6">
                    <v-text-field
                    clearable
                    variant="outlined"
                    v-model="supplier"
                    type="text"
                    label="Supplier Name">
                    </v-text-field>  
                </v-col>

                <v-col cols="12" md="6">
                    <v-text-field
                    clearable
                    variant="outlined"
                    v-model="size"
                    type="text"
                    hint="Enter the size of item ,accepts numbers and statement"
                    label="Product Size">
                    </v-text-field>  
                </v-col>

                <v-col cols="12" md="6">
                    <v-number-input
                    clearable
                    variant="outlined"
                    v-model="purchasingPrice"
                    min="0"
                     hint="This is the price per unit item"
                    label="Purchasing Price">
                    </v-number-input> 
                </v-col>

                <v-col cols="12" md="6">
                    <v-number-input
                    clearable
                    variant="outlined"
                    v-model="sellingPrice"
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
                    v-model="quantity"
                    label="Product Quanity">
                    </v-number-input> 
                </v-col>

                <v-col cols="12" md="6">
                   <v-file-input
                   label="Select file"
                   @change="imageUpload"
                   variant="outlined"
                   clearable
                   >
                   </v-file-input> 
                </v-col>

                <v-col cols="12" md="6">
                    <v-select
                        v-model="category_id"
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
                    v-model="amountPaidToSupplier"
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
                    v-model="description"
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
                      Add Product
                    </v-btn>
                </v-col>
            </v-row>
         </v-form>

    </v-card>
</template>

