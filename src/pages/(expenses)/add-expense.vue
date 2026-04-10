<script setup>
import {useRouter} from "vue-router";
import {useExpense} from "@/composables/expense/expense.js";

let {
    fetchExpenses,
    expenses,
    addExpense,
    type,
    reason,
    receiver,
    required_amount,
    amount_paid,
} = useExpense();

let router = useRouter();
</script>

<template>
     <!-- Header -->
   <v-card class="pa-4 my-3" elevation="8">
      <v-card-title class="text-center text-dark fw-bolder">
       Add Expense
    </v-card-title>

        <!-- form -->
         <v-form @submit.prevent="addExpense(router)">
            <v-row justify="between" class="pa-4">
                <v-col cols="12" md="6">
                    <v-select
                    clearable
                    chips
                    :items="['Bill','Wage','Salary','Miscellaneous']"
                    v-model="type"
                    variant="outlined"
                    label="Select Type Of Expense"
                    />
  
                </v-col>

                <v-col cols="12" md="6">
                    <v-text-field
                    clearable
                    variant="outlined"
                    v-model="receiver"
                    type="text"
                    label="Name Of Person/Organisation Receiving Payment">
                    </v-text-field>  
                </v-col>

                <v-col cols="12" md="6">
                    <v-number-input
                    clearable
                    variant="outlined"
                    v-model="required_amount"
                    min="0"
                     hint="Amount in Ksh"
                    label="Amount To Be Paid">
                    </v-number-input> 
                </v-col>

                <v-col cols="12" md="6">
                    <v-number-input
                    clearable
                    variant="outlined"
                    v-model="amount_paid"
                    hint="This is Real Amount - Amount Paid"
                    min="0"
                    label="Amount Paid">
                    </v-number-input> 
                </v-col>


                <v-col cols="12" md="12">
                    <v-textarea
                    clearable
                    variant="outlined"
                    v-model="reason"
                    label="Reason For Payment">
                    </v-textarea>  
                </v-col>
            </v-row>

            <v-row justify="center" class="pa-6" >
                <v-col cols="12" md="6">
                    <v-btn 
                     variant="flat"
                     type="submit"
                     class="w-100 "
                     color="primary"
                      prepend-icon="mdi-plus">
                      Add Expense
                    </v-btn>
                </v-col>
            </v-row>
         </v-form>
    </v-card>
</template>

