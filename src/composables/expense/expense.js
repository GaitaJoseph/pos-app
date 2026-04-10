import {ref} from "vue";

import axios from "axios";
import Swal from "sweetalert2";


let type = ref('');
let reason = ref("");
let receiver = ref("");
let required_amount = ref(null);
let amount_paid = ref(null);

let addExpense = async (router) => {
  try {

    let payload = {
      type: type.value,
      reason: reason.value,
      receiver: receiver.value,
      required_amount: required_amount.value,
      amount_paid: amount_paid.value,
    };

    let response = await axios.post("/expense", payload);

    if (response?.data?.status === 200) {
        await fetchExpenses();
        await fetchExpensesWithBalance();
         Swal.fire({
            toast: true,
            text: response?.data?.message ?? "Expense Saved",
            icon: "success",
            timer: 1000,
            timerProgressBar: true,
            position: "top-end",
            showConfirmButton: false
          });

      router.push("/expenses");

      //  Optional: Reset form after success
      type.value = "";
      reason.value = "";
      receiver.value = "";
      required_amount.value = null;
      amount_paid.value = null;
    }

  } catch (error) {
    Swal.fire({
      text: error?.response?.data?.message ?? "Something went wrong",
      icon: "error",
      confirmButtonText: "OK",
    });
  }
};

//fetching expenses
let expenses = ref([]);

let fetchExpenses = async ()=>{
  try {
    let response = await axios.get("/expense");
    if(response?.data?.status === 200){
        expenses.value = response?.data?.data ?? [];
        console.log( expenses.value);
    }
  } catch (error) {
    Swal.fire({
      text: error?.response?.data?.message ?? "Something went wrong",
      icon: "error",
      confirmButtonText: "OK",
    });
  }
}

const showViewDetailsDialog = ref(false);
const itemToView = ref({});

const viewDetails = (item) => {
  showViewDetailsDialog.value = !showViewDetailsDialog.value;
  itemToView.value = item;
};

let deleteItem = async (item)=>{
   try {
                  let results =  Swal.fire({
                      text: "Are you sure you want to delete? \n This change cannot be undone ",
                      showCancelButton : true,
                      cancelButtonText : "CANCEL",
                      confirmButtonText : "OK"
                  });
          
                if((await results).isConfirmed){
                    let response = await axios.delete(`/expense/${item.id}`);
                     if(response?.data?.status === 200){
                      await fetchExpenses();
                      await fetchExpensesWithBalance();
                      Swal.fire({
                          toast : true,
                          text : response?.data?.message ?? "expense deleted succesfully",
                          timer : 1000,
                          timerProgressBar : true,
                          position : "top-end",
                          icon : "success",
                          showConfirmButton : false,
                      });
                  }
                }
              } catch (error) {
                   const message =
          error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Something went wrong";
                  Swal.fire({
                      text: message,
                      confirmButtonText : "OK"
                  });
              }
  
}

const showEditDialog = ref(false)
const editableValue = ref({})

const editDetails = (item)=> {
  console.log(item)
  editableValue.value = {
    ...item,
    amount_paid : Number(item.amount_paid),
    required_amount : Number(item.required_amount),
    balance : Number(item.balance),

  }
  showEditDialog.value = true;      
   console.log(editableValue.value);
}

let updateExpense = async (router) => {

  const payload = {
    type: editableValue.value.type,
    reason: editableValue.value.reason,
    receiver: editableValue.value.receiver,
    required_amount: editableValue.value.required_amount,
    amount_paid: editableValue.value.amount_paid,
  };

  try {
    const response = await axios.put(
      `/expense/${editableValue.value.id}`,
      payload
    );

    if (response?.data?.status === 200) {

      await fetchExpenses();
      await fetchExpensesWithBalance();

      showEditDialog.value = false;

      Swal.fire({
        toast: true,
        text: response?.data?.message ?? "Expense updated",
        icon: "success",
        timer: 1000,
        position: "top-end",
        showConfirmButton: false
      });

    }

  } catch (error) {
    Swal.fire({
      text: error?.response?.data?.message ?? "Something went wrong",
      icon: "error",
      confirmButtonText: "OK",
    });
  }
};

//fetching expenses
let expensesWithBalance = ref([]);

let fetchExpensesWithBalance = async ()=>{
  try {
    let response = await axios.get("/expense/balance");
    if(response?.data?.status === 200){
        expensesWithBalance.value = response?.data?.data ?? [];
        console.log( expensesWithBalance.value);
    }
  } catch (error) {
    Swal.fire({
      text: error?.response?.data?.message ?? "Something went wrong",
      icon: "error",
      confirmButtonText: "OK",
    });
  }
}



export function useExpense (){
    return {
        fetchExpensesWithBalance,
        expensesWithBalance,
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
       
    }
}
