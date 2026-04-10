<script setup>
import { ref,onMounted } from 'vue'

import { useCategory } from "@/composables/category/category.js";

import {useProduct} from "@/composables/(product)/product.js";

import dayjs from "dayjs";

import {useDamage} from "@/composables/damage/damage.js";

let {
        damages,
       filteredCategory,
       selectedProduct,
       damageQuantity, 
       saveDamagedItem,
       deleteDamage,
       updateDamage,
       editDamage,
       fetchDamages,
        showEditModel,
       edit_quantity,
       edit_name ,

      
    } = useDamage();


const {
    categories,
    fetchCategories,
     } = useCategory();

let {
    products,
    fetchProducts,
  } = useProduct();     

  const headers = [
    { title: "Time Recorded", value: "created_at", sortable: true },
    { title: "Name", value: "name", sortable: true },
    { title: "Price", value: "price", sortable: true },
    { title: "Quantity", value: "quantity", sortable: true },
    { title: "Unit Price", value: "selling_price", sortable: true },
    { title: "Loss", value: "total_cost", sortable: true },
    { title: "Cumulative Quantity Loss ", value: "total_number_this_product_damaged", sortable: true },
    { title: "Cumulative Cost Loss", value: "total_cost_for_all_damages", sortable: true },
    { title: "Actions", value: "actions", sortable: false },
  ];

 let filterProductByCategory = computed( ()=>{

    if(!filteredCategory.value) return [];

        return products.value.filter( (product)=>{
          return product.category_id === filteredCategory.value
        });
  })  

const search = ref("");


onMounted( async ()=>{
        await fetchCategories();
        await fetchProducts();
        await fetchDamages();
})
</script>


<template>
    <!-- Header -->
   <v-card class="pa-4 my-3" elevation="8">
      <v-card-title class="d-flex justify-space-between align-center">
            <div class="text-h6 font-weight-bold">
                Products Damaged
            </div>
        </v-card-title>
    </v-card>


    <v-card class="pa-3" >
            <v-row justify="center">
               
                    <v-col cols="12" md="10">
                      <v-select
                        v-model.trim=" filteredCategory"
                        label="Select Item Category To Filter"
                        variant="outlined"
                        :items="categories"
                        item-value = "id"
                        item-title = "categoryName"
                        chips
                        />
                     </v-col>

                    <v-col cols="12" md="10">
                      <v-select
                        v-model.trim="selectedProduct"
                        label="Select product name"
                        variant="outlined"
                        :items="filterProductByCategory"
                        item-value = "id"
                        item-title = "name"
                        chips
                     />
                     </v-col>

                    <v-col cols="12" md="10">
                      <v-number-input
                        v-model.number.trim="damageQuantity"
                        label="Set Quantity Damaged"
                        variant="outlined"
                        min="0"
                     />
                    </v-col>
                
            </v-row>
           
            <v-row justify="center">
                <v-col cols="12" md="5">
                    <v-btn 
                        @click="saveDamagedItem"
                        class="w-100"
                        color="primary"
                        type="submit"
                        variant="flat"
                        prepend-inner-icon="mdi-plus"
                    >
                        Add Damaged Product
                    </v-btn>
                </v-col>
            </v-row>
    </v-card>

    <v-card>
        <v-card-title class="text-center">
            List Of Damaged Items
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
        :items="damages"
        :search="search"
        >
        <template #item.created_at="{ item }">
            {{ dayjs(item.created_at).format("DD MMM YYYY, h:mm") }}
        </template>

         <template #item.actions="{ item }">
            <div class="d-flex flex-row">
                 <v-btn 
                    @click="deleteDamage(item.id)" 
                    color="white" 
                    class="bg-warning ma-2" 
                    prepend-icon="mdi-delete">
                    Del
                 </v-btn>

                 <v-btn 
                    @click="editDamage(item)" 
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
                <v-card-title class="fw-bold text-center">Edit Damage</v-card-title>
    
                <div class="ma-4">
                <v-text-field
                    v-model="edit_quantity"
                    type="number"
                    min="0"
                    variant="outlined"
                    label="Edit Quantity"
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
                        @click="updateDamage"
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