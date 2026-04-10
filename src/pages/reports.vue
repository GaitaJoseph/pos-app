<script setup>
import { ref,onMounted} from 'vue';

import { useSell } from '@/composables/sell/sell.js';

let {
  sells,
  customersWithBalance,
  details,
  showDetails,
  showEditForm,
  edit_items,
  updateBalance,
  fetchSells,
  customersWithBalances,
  viewDetails,
  editSell,
  updateSale,
  deleteSell,
  cartTotal,
  balance
} = useSell();

import dayjs from "dayjs";


let detailHeaders = ref([
  {title : "Date",value : "created_at",sortable : true},
  {title : "Item",value : "item_name",sortable : true},
  {title : "Price Per Item",value : "unit_price",sortable : true},
  {title : "Quantity",value : "quantity",sortable : true},
  {title : "Sub Totals",value : "sub_totals",sortable : true},

]);

let headers = ref([
  {title : "#id",value : "id",sortable : true},
{title : "Time Created",value : "created_at",sortable : true},
{title : "Time Updated",value : "updated_at",sortable : true},
{title : "Cart Total",value : "cart_total",sortable : true},
{title : "Paid Amount",value : "paid_amount",sortable : true},
{title : "Discount",value : "discount",sortable : true},
{title : "Balance",value : "balance",sortable : true},
{title : "Payment Method",value : "paymentMethod",sortable : true},
{title : "Buyer Name",value : "buyer_name",sortable : true},
{title : "Buyer Phone",value : "buyer_phone",sortable : true},
{title : "Action",value : "action",sortable : false},
]);

let balanceHeader = ref([
  {title : "Name Of Buyer",value : "buyer_name",sortable : true},
  {title : "Buyer Phone",value : "buyer_phone",sortable : true},
  {title : "Paid Amount",value : "paid_amount",sortable : true},
  {title : "Balance",value : "balance",sortable : true},
  {title : "Action",value : "action",sortable : false},
]);

let searchWithBalance = ref("");
let search = ref("");
let items = sells;

onMounted( ()=>{
  fetchSells();
  customersWithBalances()
})
</script>

<template>
   <!-- Header -->
  <v-card class="pa-4 my-3" elevation="8">
      <v-card-title class="d-flex justify-space-between align-center">

            <!-- Title -->
            <div class="text-h6 font-weight-bold mx-4">
              All Sales Report
            </div>

            <!-- Search Field -->
            <v-text-field
              v-model.trim="search"
              clearable
              density="comfortable"
              hide-details
              style="max-width: 350px"
              label="Search Item"
              variant="outlined"
              prepend-inner-icon="mdi-magnify"
            />

        </v-card-title>
    </v-card>


  <v-card>  
    <v-data-table
      :headers="headers"
      :items = "items"
      :search="search"
      dense
    >
    <template #item.created_at="{item}">
        {{ dayjs(item.created_at).format("DD MMM YYYY, h:mm ") }}
       
    </template>

     <template #item.updated_at="{item}">
        {{ dayjs(item.updated_at).format("DD MMM YYYY, h:mm ") }}
       
    </template>

    <template #item.action="{item}">
       <div class="d-flex flex-row">
         <v-btn @click="viewDetails(item.id)" small prepend-icon="mdi-eye" class="ma-2 bg-success"> Details</v-btn>
         <v-btn @click="editSell(item)" small prepend-icon="mdi-pencil" class="ma-2 bg-info"> Edit</v-btn>
         <v-btn @click="deleteSell(item.id)"small prepend-icon="mdi-delete" class="ma-2 bg-warning"> Del</v-btn>
       </div>
    </template>
    </v-data-table>

  </v-card>

<v-dialog
  v-model="showEditForm"
  max-width="900"
  scrollable
>
  <v-card>

    <!-- TITLE -->
    <v-card-title class="text-h6 text-center py-4">
      Edit Sale Details
    </v-card-title>

    <v-divider />

    <v-card-text class="pa-4">

      <v-container fluid>
        <v-row>

          <!-- LEFT COLUMN -->
          <v-col cols="12" md="6">

            <v-text-field
              v-model.trim="edit_items.buyer_name"
              label="Buyer Name"
              variant="outlined"
              density="comfortable"
            />

            <v-text-field
              v-model.trim="edit_items.buyer_phone"
              label="Buyer Phone"
              variant="outlined"
              density="comfortable"
            />

            <v-select
              v-model="edit_items.paymentMethod"
              label="Payment Method"
              :items="['M-pesa','Cash-Payment']"
           
              variant="outlined"
              density="comfortable"
            />

          </v-col>

          <!-- RIGHT COLUMN -->
          <v-col cols="12" md="6">

            <v-text-field
              :model-value="cartTotal"
              label="Cart Total"
              variant="outlined"
              readonly
            />

            <v-text-field
              v-model.number="edit_items.discount"
              label="Discount"
              variant="outlined"
            />

            <v-text-field
              v-model.number="edit_items.paid_amount"
              label="Paid Amount"
              variant="outlined"
            />

            <v-text-field
              :model-value="balance"
              label="Balance"
              variant="outlined"
              readonly
            />

          </v-col>

        </v-row>

        <!-- SALE ITEMS SECTION -->
        <v-row class="mt-4">
          <v-col cols="12">
            <div class="text-subtitle-1 font-weight-medium mb-2">
              Sale Items
            </div>

            <v-table density="comfortable">
              <thead>
                <tr>
                  <th class="text-left">Item</th>
                  <th class="text-left">Quantity</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(item, index) in edit_items.sale_items"
                  :key="index"
                >
                  <td>{{ item.item_name }}</td>
                  <td style="max-width: 120px;">
                    <v-text-field
                      v-model.number="item.quantity"
                      type="number"
                      min="1"
                      density="compact"
                      hide-details
                      variant="outlined"
                    />
                  </td>
                </tr>
              </tbody>
            </v-table>
          </v-col>
        </v-row>

      </v-container>

    </v-card-text>

    <v-divider />

    <!-- ACTIONS -->
    <v-card-actions class="justify-end pa-4">
      <v-btn
        variant="outlined"
        color="grey"
        @click="showEditForm = false"
      >
        Cancel
      </v-btn>

      <v-btn
        color="success"
        variant="flat"
        class="ml-2"
        @click="updateSale"
      >
        Update Sales
      </v-btn>
    </v-card-actions>

  </v-card>
</v-dialog>


<!-- Sale Details Modal -->
<v-dialog
  v-model="showDetails"
  max-width="700"
  persistent
>
  <v-card>
    <!-- Title -->
    <v-card-title class="text-center font-weight-bold">
      Sale Details
    </v-card-title>

    <!-- Table -->
    <v-card-text>
      <v-data-table
        :headers="detailHeaders"
        :items="details"
        item-key="id"
        hide-default-footer
      >
        <!-- Created At Column -->
        <template #item.created_at="{ item }">
          {{ dayjs(item.created_at).format("DD MMM YYYY, h:mm A") }}
        </template>
      </v-data-table>
    </v-card-text>

    <!-- Actions -->
    <v-card-actions class="justify-end">
      <v-btn
        color="warning"
        variant="flat"
        prepend-icon="mdi-cancel"
        @click="showDetails = false"
      >
        Close
      </v-btn>
    </v-card-actions>
  </v-card>
</v-dialog>

<!-- Customers with balances -->
<v-card>
  <v-card-title class="text-center">
    Buyers With Balances
  </v-card-title>
  <v-row justify="center">
      <v-col cols="12" md="10">
          <v-text-field
            type="text"
            v-model.trim="searchWithBalance"
            label="Search With Balance "
            variant="outlined"
          />
      </v-col>  
  </v-row>

  <v-data-table
  :headers="balanceHeader"
  :items="customersWithBalance"
  :search="searchWithBalance"
  dense
>
  <template #item.balance="{ item }">
    <v-text-field
      v-model.number="item.editableBalance"
      type="number"
      min="0"
      :max="item.balance"
      dense
      label="Partial Balance Updates"
    />
  </template>

  <template #item.action="{ item }">
    <v-tooltip location="top" text="Edit balance and click here to update and by clicking without update clears the whole balance">
      <template #activator="{props}">
          <v-btn
              v-bind="props"
              @click="updateBalance(item)"
              prepend-icon="mdi-update"
              class="bg-warning"
              small
            >
      Update Balance
    </v-btn>
      </template>
    </v-tooltip>
  </template>
</v-data-table>

</v-card>

 
</template>


 