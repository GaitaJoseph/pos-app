<script setup>
import { onMounted,computed,ref } from "vue";
import dayjs from "dayjs";
import { useCategory } from "@/composables/category/category.js";

const {
    name,
    categories,
    category,
    showEditModel,
    postCategory,
    fetchCategories,
    deleteCategory,
    fetchCategory,
    updateCategory } = useCategory();

const headers = [
  { title: "Category", value: "categoryName", sortable: true },
  { title: "Date Created", value: "created_at", sortable: true },
  { title: "Created_by", value: "user.name", sortable: true },
  { title: "Action", value: "action", sortable: false },
];

const items = categories;
console.log(items.value)

let search = ref("");

onMounted( async ()=>{
  await fetchCategories();
})
</script>


<template>
      <!-- Header -->
   <v-card class="pa-4 my-3" elevation="8">
      <v-card-title class="d-flex justify-space-between align-center">
            <div class="text-h6 font-weight-bold">
               Management Categories
            </div>
        </v-card-title>
    </v-card>


    <v-card class="pa-4 mt-5" >
      <v-row justify="center">
        <v-col cols="12" md="12">

          <v-form @submit.prevent="postCategory">
            <v-row justify="space-between" align="center">
                
              <!-- Input -->
              <v-col cols="12" md="8">
                <v-text-field
                  v-model="name"
                  clearable
                  variant="outlined"
                  label="Create Main Category Name"
                  hint="e.g Books, Pens, Bags"
                />
              </v-col>

              <!-- Button -->
              <v-col cols="12" md="4">
                <v-tooltip text="click or touch here to save category">
                    <template #activator="{props}">
                        <v-btn 
                         type="submit" 
                        v-bind="props" 
                        variant="flat" 
                        color="primary" 
                        prepend-icon="mdi-plus" 
                        class="ma-0"> Add Category
                        </v-btn>
                    </template>
                </v-tooltip>
                 
              </v-col>
            </v-row>
          </v-form>

        </v-col>
      </v-row>
    </v-card>

    <v-card>
      <v-card-title class="text-center">List OF Available Categories</v-card-title>

      <v-text-field
       variant="outlined" 
       v-model="search" 
       label="Search category" 
       class="mx-3 w-50"
       prepend-inner-icon="mdi-magnify"/>

      <v-data-table
      :headers="headers"
      :items="items"
      :search="search">
    
    <template #item.created_at="{ item }">
    {{ dayjs(item.created_at).format("DD MMM YYYY, h:mm ") }}
    </template>

    <template #item.action="{ item }">
      <v-btn @click="deleteCategory(item.id)" prepend-icon="mdi-delete" class="bg-warning my-3 mx-2">Del</v-btn>
       <v-btn @click="fetchCategory(item.id)" prepend-icon="mdi-cog" class="bg-primary my-3 mx-2">Edit</v-btn>
    </template>
    
    </v-data-table>

    <v-row justify="center">
    <v-col cols="12" md="8">

    <v-dialog v-model="showEditModel">
      <v-card>
        <v-card-title class="text-center">Edit Category</v-card-title>
        <v-form @submit.prevent="updateCategory(category.id)" class="pa-4">
            <v-row justify="space-between" align="center">
                
              <!-- Input -->
              <v-col cols="12" md="8">
                <v-text-field
                  class="p-4"
                 v-model="category.categoryName"
                  clearable
                  variant="outlined"
                  label="Create Main Category Name"
                  hint="e.g Books, Pens, Bags"
                />
              </v-col>

              <!-- Button -->
              <v-col cols="12" md="4">
                <v-tooltip text="click or touch here to save category">
                    <template #activator="{props}">
                        <v-btn 
                         type="submit" 
                        v-bind="props" 
                        variant="outlined" 
                        color="primary" 
                        prepend-icon="mdi-plus" 
                        class="ma-0"> Update Category
                        </v-btn>
                    </template>
                </v-tooltip>
                 
              </v-col>
            </v-row>
          </v-form>

          <v-card-action class="text-end pa-5">
            <v-btn 
                  variant="outlined" 
                  @click="()=>showEditModel =!showEditModel"
                  prepend-icon="mdi-close" />
          </v-card-action>
      </v-card>
    </v-dialog>
     </v-col>
    </v-row>
  
    </v-card>
  </template>
  