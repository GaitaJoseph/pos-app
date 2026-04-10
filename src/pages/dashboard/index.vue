<script setup>
import { onMounted } from "vue";
import { useDashboard } from "@/composables/dashboard/dashboard.js";

const {
        totalItemsSoldToday,
        fetchItemsSoldToday,
        salesReport,
        fetchFetchSalesReport, 
        todaysProfit,
        todayProfit ,
        paymentMethodAmount,
        cash,
        mpesa,
        fetchCurrentStock,
        currentStock,
        originalStock,
        fetchOriginalStock,
         damage ,
         returns ,
        fetchDamagesAndReturns,
        inStock ,
        outOfStock ,
        lowOnStock ,
        trackStock ,
        product_count,
         items_low_stock ,
        items_out_stock ,
         notification,
       month_total_received, 
        month_total_discount, 
         month_total_owed, 
         month_profit, 
         monthlyReport,
         month_total_debt,
    } = useDashboard();

    let outOfstockHeaders =[
        {title : "Product Image" ,value : "image_url",sortable : true},
        {title : "Product Name" ,value : "name",sortable : true}
    ]

    let lowOnstockHeaders =[
       {title : "Product Image" ,value : "image_url",sortable : true},
       {title : "Product Name" ,value : "name",sortable : true},
       {title : "Product Quantity" ,value : "quantity",sortable : true}
    ]

onMounted(() => {
    notification();
    fetchItemsSoldToday(); // works
    fetchFetchSalesReport();
    todayProfit(); 
    paymentMethodAmount();
    fetchCurrentStock();
    fetchOriginalStock();
    fetchDamagesAndReturns();
     trackStock ();
      monthlyReport();
});
</script>


<template>
  <!-- Header -->
   <v-card class="pa-4 my-3" elevation="8">
      <v-card-title class="d-flex justify-space-between align-center">
            <div class="text-h6 font-weight-bold">
              Dashboard With Stats
            </div>
        </v-card-title>
    </v-card>

  <!-- Sales Overview -->

   <v-card class="pa-4 my-3" elevation="5">
      <v-card-title class="text-start text-info">
        Todays Sales Stats
      </v-card-title>
  

  <v-row justify="start">
    <v-col cols="12" md="4">
      <v-card class="pa-4" style="background-color: #B0FFF4;">
        
          Total Amount Expected Today <br/>
         
           <v-chip color="success" variant="flat">
                   Ksh {{ salesReport.cart_total }}
            </v-chip>
        
      </v-card>
    </v-col>

     <v-col cols="12" md="4">
      <v-card class="pa-4" style="background-color: #B0FFF4;">
       
          Total Amount Received Today <br/>
         
          <v-chip color="success" variant="flat">
                   Ksh {{ salesReport.paid_amount }}
            </v-chip>
        
      </v-card>
    </v-col>

    <v-col cols="12" md="4">
      <v-card class="pa-4" style="background-color: #B0FFF4;">
        
       Total Discount Offered Today <br/>
       
         <v-chip color="success" variant="flat">
                    Ksh {{ salesReport.discount }}
            </v-chip>
      
      </v-card>
    </v-col>
  </v-row>

  <!-- Transactions & Discounts -->
  <v-row justify="space-between">
    <v-col cols="12" md="4">
      <v-card class="pa-4" style="background-color: #B0FFF4;">
       
          Number of Items Sold  <br/> 
        
            <v-chip color="success" variant="flat">
                  {{ totalItemsSoldToday }}
            </v-chip>
      
      </v-card>
    </v-col>

    <v-col cols="12" md="4">
      <v-card class="pa-4" style="background-color: #B0FFF4;">
       
          Profit Made Today <br/> 
           
             <v-chip color="success" variant="flat">
                Ksh  {{todaysProfit}}
            </v-chip>
       
      </v-card>
    </v-col>

    <v-col cols="12" md="4">
      <v-card class="pa-4" style="background-color: #B0FFF4;">
        
          Today Total Cash Payment <br/>
        
          <v-chip color="success" variant="flat">
                Ksh {{ cash }}
            </v-chip>
        
      </v-card>
    </v-col>
  </v-row>

  <!-- Payment Methods -->
  <v-row justify="space-between">
    <v-col cols="12" md="4">
      <v-card class="pa-4" style="background-color: #B0FFF4;">
       
          Today Total Mpesa Payment<br/>
           
            <v-chip color="success" variant="flat">
               Ksh {{ mpesa }}
            </v-chip>
       
      </v-card>
    </v-col>
  </v-row>
   </v-card>

  <!-- Losses & Costs -->
   <v-card class="pa-4 my-3" elevation="5">
      <v-card-title class="text-start text-info">
         Expenditure And Loses
      </v-card-title>

  <v-row justify="space-between">
    <v-col cols="12" md="4">
      <v-card class="pa-4" style="background-color: #B0FFF4;">
       
          Total Cost Of Current Stock <br/>
         
          <v-chip color="success" variant="flat">
               Ksh {{ currentStock }}
            </v-chip>
        
      </v-card>
    </v-col>

    <v-col cols="12" md="4">
      <v-card class="pa-4" style="background-color: #B0FFF4;">
      
          Original Stock Cost <br/>
         
          <v-chip color="success" variant="flat">
              Ksh {{  originalStock }}
            </v-chip>
       
      </v-card>
    </v-col>

    <v-col cols="12" md="4">
      <v-card class="pa-4" style="background-color: #B0FFF4;">
       
          Cost Of Damaged Products <br/>
         
           <v-chip color="success" variant="flat">
             Ksh {{ damage }}
            </v-chip>
        
      </v-card>
    </v-col>
  </v-row>

  <!-- Inventory Performance -->
  <v-row justify="start">
    <v-col cols="12" md="4">
      <v-card class="pa-4" style="background-color: #B0FFF4;">
           Cost Of Returned Products <br/>
          
          <v-chip color="success" variant="flat">
             Ksh {{ returns }}
            </v-chip>
    
      </v-card>
    </v-col>

    <v-col cols="12" md="4">
      <v-card class="pa-4" style="background-color: #B0FFF4;">
          All product Stocked <br/>
          
           <v-chip color="success" variant="flat">
              {{ product_count  }}
            </v-chip>
      </v-card>
    </v-col>

    <v-col cols="12" md="4">
      <v-card class="pa-4" style="background-color: #B0FFF4;">
          Items Out Of Stock <br/>
          
           <v-chip color="success" variant="flat">
              {{ outOfStock  }}
            </v-chip>
      </v-card>
    </v-col>

    <v-col cols="12" md="4">
      <v-card class="pa-4" style="background-color: #B0FFF4;">
           Lowly Stocked Items<br/>
          
             <v-chip color="success" variant="flat">
              {{ lowOnStock  }}
            </v-chip>
      </v-card>
    </v-col>

    <v-col cols="12" md="4">
      <v-card class="pa-4" style="background-color: #B0FFF4;">
          Items In Stock <br/>
           
            <v-chip color="success" variant="flat">
            {{ inStock }}
            </v-chip>
      </v-card>
    </v-col>
  </v-row>
  </v-card>

  <!-- monthly reports -->
   <v-card class="pa-5" elevation="5">
    <v-card-title class="text-start text-info">
         Monthly Sales Stats
      </v-card-title>

      <v-row>
        <v-col cols="12" md="4">
          <v-card class="pa-4" style="background-color: #B0FFF4;">
            Total Amount Received <br/>
            <v-chip color="success" variant="flat">
             Ksh {{  month_total_received }}
            </v-chip>
            
          </v-card>
        </v-col>

        <v-col cols="12" md="4">
          <v-card class="pa-4" style="background-color: #B0FFF4;">
            Total Discount Allowed <br/>
            <v-chip color="success" variant="flat">
              Ksh {{  month_total_discount }}
            </v-chip>
            
          </v-card>
        </v-col>

        <v-col cols="12" md="4">
         <v-card class="pa-4" style="background-color: #B0FFF4;">
             Outstanding Expenses <br/>
            <v-chip color="success" variant="flat">
             Ksh {{  month_total_debt }}
            </v-chip>
          </v-card>
        </v-col>

        <v-col cols="12" md="4">
          <v-card class="pa-4" style="background-color: #B0FFF4;">
            Customer Balances <br/>
             <v-chip color="success" variant="flat">
              Ksh {{ month_total_owed }}
            </v-chip>
            
          </v-card>
        </v-col>

        <v-col cols="12" md="4">
          <v-card class="pa-4" style="background-color: #B0FFF4;">
            Net Profit Received <br/>
           <v-chip color="success" variant="flat">
              Ksh {{ month_profit }}
            </v-chip>
          </v-card>
        </v-col>
      </v-row>
   </v-card>

  <!-- notification -->
<v-row justify="center">
  <v-col cols="12">
    <v-card class="pa-8 my-10" elevation="10" color="white">
      <v-card-title class="text-center">
        <v-icon class="mr-2" color="red">mdi-bell</v-icon>
        Notifications
      </v-card-title>

        <!-- card for items out of stock -->
        <v-card class="ma-3">
        <v-card-title class="text-tolowercase">Items Out Of  Stock</v-card-title>

        <div v-if="items_out_stock.length > 0">
            <v-data-table
            :items="items_out_stock"
            :headers="outOfstockHeaders"
            >
            <template #item.image_url="{item}">
              <img :src="item.image_url" height="80" :alt="item.name"></img>
            </template>
            </v-data-table>
        </div>
        <div class="pa-5" v-else>No item is out of stock </div>
      </v-card>

      <!-- card for items low on stock -->
<v-card class="ma-3">
  <v-card-title class="text-tolowercase">Items Low On Stock</v-card-title>

  <div v-if="items_low_stock.length > 0">
      <v-data-table
          :items="items_low_stock"
          :headers="lowOnstockHeaders"
      >
          <template #item.image_url="{ item }">
            <img :src="item.image_url" height="80" :alt="item.name" />
          </template>
      </v-data-table>
  </div>
  <div class="pa-5" v-else>No item is low on stock</div>
</v-card>


    </v-card>
  </v-col>
</v-row>
  
</template>
