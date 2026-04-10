<script setup>
import { ref, computed } from 'vue';
import { evaluate } from "mathjs";
import { useInventory } from "@/composables/inventory/inventory.js";

// Cart from composable
let { cart,
    increaseItem,
    decreaseItem,
    saveSale,
    amountPaid,
    paymentMethod,
    customerPhone,
    customerName,
    cartCount,
    cartTotal,
    discount, 
    expectedPayment,
    printReceipt,
    receiptRef
} = useInventory();


//receipt logic 
const now = new Date();
const currentDate = now.toLocaleDateString();
const currentTime = now.toLocaleTimeString();

let headers = ref([
    {title : "Item",value: "name"},
    {title :  "Quantity",value: 'quantity'},
    {title : "sub-Total", value: "sub_total"}
])

// ======================
// Calculator
// ======================
let display = ref('');
let showCalculator = ref(false);

const append = (value) => display.value += value;
const deleteLastChar = () => display.value = display.value.slice(0,-1);
const clearDisplay = () => display.value = "";
const calculate = () => {
  try {
    display.value = evaluate(display.value).toString();
  } catch {
    display.value = "Error";
  }
};
</script>

<template>
     <!-- Header -->
   <v-card class="pa-4 my-3" elevation="8">
      <v-card-title class="text-center text-dark fw-bolder">
        CHECKOUT PAGE
      </v-card-title>


    <!-- BUTTON TO OPEN CALCULATOR -->
    <div class="d-flex justify-end pa-4">
      <v-btn
        @click="showCalculator = !showCalculator"
        color="primary"
        variant="outlined"
      >
        Use Calculator
      </v-btn>
    </div>

    <!-- CALCULATOR DIALOG -->
    <v-dialog v-model="showCalculator" max-width="400">
      <v-card class="pa-4">
        <v-card-title class="text-center">Calculator</v-card-title>
        <v-textarea v-model="display" readonly rows="2" auto-grow class="mb-4" />
        <v-row dense>
          <v-col cols="4" v-for="btn in ['.','+','-','*','/','DEL','1','2','3','4','5','6','7','8','9','Clear','0','=']" :key="btn">
            <v-btn
              block
              :color="btn === 'Clear' ? 'error' : btn === '=' ? 'success' : 'primary'"
              @click="btn === 'DEL' ? deleteLastChar() : btn === 'Clear' ? clearDisplay() : btn === '=' ? calculate() : append(btn)"
            >
              {{ btn === '*' ? '×' : btn === '/' ? '÷' : btn }}
            </v-btn>
          </v-col>
        </v-row>
        <v-card-actions class="justify-end">
          <v-btn class="bg-warning my-3" variant="outlined" prepend-icon="mdi-close" @click="showCalculator = false">
            Close
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- CART & RECEIPT SECTION -->
    <v-row class="pa-4" dense>

        <!-- CART COLUMN -->
  <v-col cols="12" md="7">
    <v-card class="pa-4" elevation="3" rounded="lg">

      <!-- Cart Header -->
      <div class="d-flex align-center justify-space-between mb-4">
        <div class="d-flex align-center gap-2">
          <v-icon icon="mdi-cart" color="warning" size="28" />
          <span class="text-h6 font-weight-medium">Cart</span>
        </div>
        <v-chip color="warning" variant="flat">{{ cartCount }} items</v-chip>
      </div>

      <!-- Cart Items -->
      <v-divider class="my-2"/>
      <div v-for="item in cart" :key="item.id" class="py-2">
        <div class="d-flex justify-space-between align-center">

          <!-- Item Info -->
          <div class="d-flex align-center gap-3">
            <img :src="item.image_url" height="50" contain :alt="item.name" />
            <div>
              <div class="font-weight-medium">{{ item.name }}</div>
              <div class="text-caption">{{ item.quantity }} × Ksh {{ item.sellingPrice }}</div>
            </div>
          </div>

          <!-- Subtotal + Quantity Buttons -->
          <div class="d-flex align-center gap-3">
            <div class="font-weight-bold text-right">Ksh {{ item.sub_total }}</div>
            <div class="d-flex flex-column mx-3">
              <v-btn 
                    @click="increaseItem(item)"
                    small 
                    color="success" 
                    prepend-icon="mdi-cart" 
                    class="my-2">
                    +
                </v-btn>
              <v-btn 
                    @click="decreaseItem(item)"
                    small 
                    color="error"  
                    prepend-icon="mdi-cart" 
                    class="my-2">
                    -
                </v-btn>
            </div>
          </div>

        </div>
        <v-divider class="my-2"/>
      </div>

      <!-- Cart Totals & Payment -->
      <div class="mt-4 d-flex flex-column gap-3">

        <!-- Total -->
        <div class="d-flex justify-space-between font-weight-medium">
          <span>Cart Total:</span>
          <span class="font-weight-bold">Ksh {{ cartTotal }}</span>
        </div>

        <!-- Customer Details: responsive -->
        <div class="d-flex flex-column flex-md-row gap-2">
          <v-text-field
            v-model.trim="customerName"
            label="Customer Name"
            variant="outlined"
            color="primary"
            class="mx-2"
          />
          <v-text-field
            v-model.trim="customerPhone"
            label="Customer Phone"
            variant="outlined"
            color="primary"
            class="mx-2"
          />
        </div>

        <!-- Payment Method -->
        <v-select
          v-model="paymentMethod"
          label="Payment Method"
          :items='["M-pesa","Cash-Payment"]'
          chips
        />

        
         <!-- Discont Allowed -->
        <v-text-field
          v-model="discount"
          label="Discount Allowed"
          type="number"
          min="0"
          variant="outlined"
        />

        <!-- Amount Paid -->
        <v-text-field
          v-model="amountPaid"
          label="Amount Paid"
          type="number"
          min="0"
          variant="outlined"
        />

       
        <div class="d-flex justify-space-between font-weight-medium">
          <span>Amount After Discount :</span>
           <span> Ksh {{ expectedPayment }}</span>
        </div>


        <!-- Expected Balance -->
        <div class="d-flex justify-space-between font-weight-medium">
          <span>Expected Balance:</span>
          <span class="font-weight-bold">Ksh {{ amountPaid - expectedPayment }}</span>
        </div>

      </div>

      <v-card-actions>
        <v-btn 
            @click="saveSale"
            class=" w-100 my-2 bg-warning" 
            color="white" 
            prepend-icon="mdi-cash">
            CheckOut
        </v-btn>
      </v-card-actions>

    </v-card>
  </v-col>

     <!-- RECEIPT COLUMN -->
<v-col cols="12" md="5">
  <v-card class="pa-4" elevation="3" rounded="lg">

    <!-- Receipt Header -->
    <div class="d-flex align-center justify-space-between mb-4">
      <div class="d-flex align-center">
        <v-icon icon="mdi-receipt" color="success" size="28" class="mr-2" />
        <span class="text-h6 font-weight-medium">Receipt</span>
      </div>
      <v-chip color="success" variant="flat">
        {{ cartCount }} items
      </v-chip>
    </div>

    <v-divider class="mb-3" />

    <!-- RECEIPT BODY (this is what will be printed) -->
    <div ref="receiptRef" class="receipt">

      <!-- Date & Time -->
      <div class="text-center mb-3">
        <div>Date: {{ currentDate }}</div>
        <div>Time: {{ currentTime }}</div>
      </div>

      <v-divider class="my-3" />

      <!-- Receipt Title -->
      <div class="text-center font-weight-bold mb-2">
        RECEIPT
      </div>

      <v-divider class="my-3" />

      <!-- Items Table -->
      <v-data-table
        :headers="headers"
        :items="cart"
        hide-default-footer
        density="compact"
        class="elevation-0"
      />

      <v-divider class="my-3" />

      <!-- Totals -->
      <div class="px-2">

        <div class="d-flex justify-space-between mb-2">
          <span>Total Items:</span>
          <strong>{{ cartCount }}</strong>
        </div>

        <div class="d-flex justify-space-between mb-2">
          <span>Cart Total:</span>
          <strong>Ksh {{ cartTotal }}</strong>
        </div>

        <div class="d-flex justify-space-between mb-2">
          <span>Discount:</span>
          <strong>Ksh {{ discount }}</strong>
        </div>

        <div class="d-flex justify-space-between mb-2">
          <span>Amount After Discount:</span>
          <strong>Ksh {{ expectedPayment }}</strong>
        </div>

        <v-divider class="my-2" />

        <div class="d-flex justify-space-between">
          <span>Balance:</span>
          <strong>
            Ksh {{ amountPaid - expectedPayment }}
          </strong>
        </div>

      </div>

      <v-divider class="my-3" />

      <!-- Footer -->
      <div class="text-center text-caption mt-2">
        Thank you for your purchase 
      </div>

    </div>

  </v-card>
</v-col>

    </v-row>

  </v-card>
</template>

<style scoped>

@media print{
    body{
        visibility: hidden;
    }

    .receipt,.receipt{
        visibility : visible;
    }

    .receipt{
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
    }
}

</style>
