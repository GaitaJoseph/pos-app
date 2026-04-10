<script setup>
import { ref,onMounted } from "vue";
import {useRouter} from "vue-router";
import {useExpense} from "@/composables/expense/expense.js";
import dayjs from "dayjs";

let {
        fetchExpenses,
        expenses,
        addExpense,
        type,
        reason,
        receiver,
        required_amount,
        amount_paid,
        viewDetails,
        deleteItem,
        editDetails,
        showViewDetailsDialog,
        itemToView,
        showEditDialog,
        editableValue,   // ✅ ADD THIS
        updateExpense,
        fetchExpensesWithBalance,
        expensesWithBalance,
} = useExpense();

let router = useRouter(); 

let headers = [
            {title : "Date Created", value : "created_at", sortable : true},
            {title : "Date Updated", value : "updated_at", sortable : true},
            {title : "Type Of Expense", value : "type", sortable : true},
            {title : "Reason ", value : "reason", sortable : true},
            {title : "Paid To  ", value : "receiver", sortable : true},
            {title : "Amount Required", value : "required_amount", sortable : true},
            {title : "Amount paid", value : "amount_paid", sortable : true},
            {title : "Balance", value : "balance", sortable : true},
            {title : "Action Buttons", value : "action", sortable : false}
    ];

let search = ref("") 
let searchWithBalance = ref("")   

onMounted( ()=>{
    fetchExpenses();
    fetchExpensesWithBalance();
})

</script>

<template>
   <!-- Header -->
<v-card class="pa-4 my-3" elevation="8">
    <v-card-title class="d-flex justify-space-between align-center">

    <div class="d-flex align-center flex-grow-1">
        <div class="text-h6 font-weight-bold">
        Expenses And Bills
        </div>

        <v-btn color="primary" @click="$router.push('/add-expense')">
        Add Expense
        </v-btn>
    </div>
    </v-card-title>
</v-card>

    <!-- card to display bills with balances  -->
     <v-card>
        <v-card-title>
            <v-text-field
                v-model.trim="search"
                label="Search From Table"
                variant="outlined"
                color="primary"
                clearable
                class="mx-1 mx-md-10 my-5"
                prepend-inner-icon="mdi-magnify"
            />

            <div class="my-3 mx-5 pa-2 bg-secondary rounded">All Expenses</div>
        </v-card-title>

        <v-data-table
        :search="search"
        :items="expenses"
        :headers="headers"
        >

        <template #item.created_at="{item}">
            {{dayjs(item.created_at).format("DD MMM YYYY, h: mm")}}
        </template>

        <template #item.updated_at="{item}">
            {{dayjs(item.updated_at).format("DD MMM YYYY, h: mm")}}
        </template>

        <template #item.action="{item}">
           <div class="d-flex flex-row">
                <v-btn 
                    @click="viewDetails(item)"
                    class="ma-2 bg-info"
                    prepend-icon="mdi-eye"
                    >
                    View
                </v-btn>

                <v-btn 
                    @click="deleteItem(item)"
                    class="ma-2 bg-red"
                    prepend-icon="mdi-delete"
                    >
                    Del
                </v-btn>

                <v-btn 
                    @click="editDetails(item)"
                    class="ma-2 bg-warning"
                    prepend-icon="mdi-pencil"
                    >
                    Edit
                </v-btn>
           </div>
        </template>
        </v-data-table>
     </v-card>


     <!-- card to display  bills with balances  -->
     <v-card>
        <v-card-title>
            <v-text-field
                v-model.trim="searchWithBalance"
                label="Search From Table"
                variant="outlined"
                color="primary"
                clearable
                class="mx-1 mx-md-10 my-5"
                prepend-inner-icon="mdi-magnify"
            />
             <div class="d-flex align-center flex-grow-1">
                <div class="my-3 mx-5 pa-2 bg-secondary rounded">Expenses With Pending Balances</div>
            </div>
            </v-card-title>

            <v-data-table
            :headers="headers"
            :search="searchWithBalance"
            :items="expensesWithBalance"
            
            >

            <template #item.created_at="{item}">
                {{dayjs(item.created_at).format("DD MMM YYYY, h: mm")}}
            </template>

            <template #item.updated_at="{item}">
                {{dayjs(item.updated_at).format("DD MMM YYYY, h: mm")}}
            </template>

            <template #item.action="{item}">
            <div class="d-flex flex-row">
                    <v-btn 
                        @click="viewDetails(item)"
                        class="ma-2 bg-info"
                        prepend-icon="mdi-eye"
                        >
                        View
                    </v-btn>

                    <v-btn 
                        @click="deleteItem(item)"
                        class="ma-2 bg-red"
                        prepend-icon="mdi-delete"
                        >
                        Del
                    </v-btn>

                    <v-btn 
                        @click="editDetails(item)"
                        class="ma-2 bg-warning"
                        prepend-icon="mdi-pencil"
                        >
                        Edit
                    </v-btn>
                </div>
            </template>
            </v-data-table>
     </v-card>

     <!-- Model for showing product details  itemToView, -->
     <v-dialog v-model="showViewDetailsDialog" max-width="600" >
        <v-card class="pa-6 ma-6">
            <v-card-title class="fw-bolder fs-4"> View Details</v-card-title>

            <v-list>
                <v-list-item>
                    Record Created On : {{ dayjs(itemToView.created_at).format("DD MMM YYYY,h:mm") }}
                </v-list-item>
                <v-list-item>
                    Record Updated On : {{ dayjs(itemToView.created_at).format("DD MMM YYYY,h:mm") }}
                </v-list-item>
                <v-list-item>
                    Type Of Expense : {{ itemToView.type }}
                </v-list-item>
                <v-list-item>
                    Paid To  : {{ itemToView.receiver }}
                </v-list-item>
                <v-list-item>
                    Payment Reason  : {{ itemToView.reason }}
                </v-list-item>
                <v-list-item>
                    Amount Required  : Ksh {{ itemToView.required_amount }}
                </v-list-item>
                <v-list-item>
                    Amount Paid  : Ksh {{ itemToView.amount_paid }}
                </v-list-item>
                <v-list-item>
                    Balance  : Ksh {{ itemToView.balance }}
                </v-list-item>
            </v-list>

            <v-card-actions>
                <v-btn
                    @click="showViewDetailsDialog = false"
                    prepend-icon="mdi-close"
                    color="warning"
                    variant="flat"
                    >
                    Close
                </v-btn>
            </v-card-actions>
        </v-card>
     </v-dialog>

     <!-- dialog box to edit data -->
    <v-dialog v-model="showEditDialog" max-width="600">
        <v-card v-if="showEditDialog" class="pa-6 ma-6">
            <v-card-title class="fw-bolder fs-4 text-center">Edit Details</v-card-title>
                <v-text-field v-model="editableValue.type" label="Type" />
                <v-text-field v-model="editableValue.reason" label="Reason" />
                <v-text-field v-model="editableValue.receiver" label="Receiver" />

                <v-number-input
                v-model="editableValue.required_amount"
                label="Required Amount"
                />

                <v-number-input
                v-model="editableValue.amount_paid"
                label="Amount Paid"
                />

                <v-number-input
                v-model="editableValue.balance"
                readonly
                label="Balance"
                />

               <v-card-actions>
                    <div class="d-flex justify-content-between">

                        <!-- update button to update changes -->
                         <v-btn 
                            class="ma-3 pa-2"
                            @click="updateExpense(router)"
                            variant="flat"
                            color="primary"
                            prepend-icon="mdi-content-save"
                            >
                            Update
                        </v-btn>

                        <!-- closing button to closse the model -->
                        <v-btn 
                            class="ma-3 pa-2"
                            @click="showEditDialog = !showEditDialog"
                            variant="flat"
                            color="warning"
                            prepend-icon="mdi-close"
                            >
                            Close
                        </v-btn>
                    </div>
               </v-card-actions>
        </v-card>
</v-dialog>

       
</template>