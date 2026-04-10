<script setup>
  import {ref,onMounted,watch} from "vue";
  import {useInventory} from "@/composables/inventory/inventory.js";

  let {products,fetchInventory,addToCart,removeFromCart,cart} = useInventory();

 let cartCount = ref(Number(0)); 

watch(
  cart,
  (newCart) => {
    console.log(Array.from(newCart));
    
    cartCount.value = newCart.reduce((accumulator,item)=>{
      return accumulator + item.quantity;
    },0)
  },
  { deep: true,immediate: true }
);
  const headers = [
    { title: "Name", value: "name", sortable: true },
    { title: "Image", value: "image_url", sortable: false },
    { title: "Selling Price", value: "sellingPrice", sortable: true },
    { title: "Quantity", value: "quantity", sortable: true },
    { title: "Stock Availability", value: "stock_status", sortable: true },
    { title: "Actions", value: "actions", sortable: false },
  ];

  let items= products;
  let search = ref('');

  onMounted(async () => {
      await fetchInventory();
  });

</script>
<template>
    <!-- Header -->
   <v-card class="pa-4 my-3" elevation="8">
      <v-card-title class="d-flex justify-space-between align-center">

         <div class="d-flex align-center flex-grow-1">
            <div class="text-h6 font-weight-bold mx-1">
                Inventory
            </div>

            
                <v-btn 
                  @click="$router.push('/cart/checkout')"
                  class=" bg-orange px-2 me-3"  
                  color="white" 
                  variant="flat" 
                  prepend-icon="mdi-cart" >
                  View Cart {{ cartCount }}
                </v-btn>
            </div>
        </v-card-title>
    </v-card>

  <v-card>
     <v-card-text>
        <v-text-field
            label="serach item"
            v-model.trim = "search"
            class="w-50"
            variant="outlined"
            prepend-inner-icon="mdi-magnify"
            color="primary"/>
        </v-card-text>

       <v-data-table
        :headers="headers"
        :items="items"
        :search="search"
        >
        <template #item.image_url="{ item }">
            <v-img :src="item.image_url" height="200" width="150" class="ma-2" contain />
        </template>

        
        <template #item.actions="{ item}">
          <div class="d-flex flex-column flex-md-row">
            <v-btn :disabled="Number(item.quantity) === 0" @click="addToCart(item)" prepend-icon="mdi-cart"  class="ma-2 bg-info" >Add To Cart</v-btn>
            <v-btn @click="removeFromCart(item)" prepend-icon="mdi-delete" class="ma-2 bg-warning" >Remove</v-btn>
           </div>
        </template>
     
        </v-data-table>
  </v-card>
</template>