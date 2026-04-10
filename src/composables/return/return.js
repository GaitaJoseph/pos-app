import {ref} from "vue";
import Swal from "sweetalert2";
import axios from "axios";
import { string } from "mathjs";

  let filteredCategory = ref(null);
  let selectedProduct = ref(null);
  let returnedQuantity = ref(0);
  let buyerPhone = ref("")

  let returns = ref([]);

  let fetchReturns = async()=>{
     try {
        let response = await axios.get("/return");

        if(response?.data?.status === 200){
            returns.value = response?.data?.data
            Swal.fire({
                toast : true,
                text : response?.data?.message ?? "Succesfully fetched",
                timer : 1000,
                timerProgress : true,
                icon : "success",
                position : "top-end",
                showCancelButton : false,
            })
        }
    } catch (error) {
         const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Something went wrong";
        Swal.fire({
            text :message,
            icon : "error",
            confirmButtonText : "OK"
        });
    }
  }

  let returnProduct = async  ()=>{
    let payload  = ref({
        product_id : selectedProduct.value,
        quantity :  returnedQuantity.value,  
        buyer_phone : buyerPhone.value,
    });

    try {
        let response = await axios.post("/return",payload.value);

        if(response?.data?.status === 200){
            fetchReturns()
            Swal.fire({
                toast : true,
                text : response?.data?.message ?? "Succesfully returned",
                timer : 1000,
                timerProgressBar : true,
                icon : "success",
                position : "top-end",
                showCancelButton : false,
            })

                            filteredCategory.value = null;
                            selectedProduct.value = null;
                            returnedQuantity.value = null;
                            buyerPhone.value = null;
        }
    } catch (error) {
         const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Something went wrong";
        Swal.fire({
            text : message,
            icon : "error",
            confirmButtonText : "OK"
        });
    }
  }
  let deleteReturn = async (id)=>{
    try {

        let results =  Swal.fire({
            text: "Are you sure you want to delete ?",
            showCancelButton : true,
            cancelButtonText : "NO",
            confirmButtonText : "OK"
        });

      if((await results).isConfirmed){
          let response = await axios.delete(`/return/${id}`);
        if(response?.data?.status === 200){
            fetchReturns();
            Swal.fire({
                toast : true,
                text : response?.data?.message ?? "Return deleted succesfully",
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

  let edit_quantity = ref(null);
  let edit_phone = ref("");
  let showEditModel = ref(false);
  let edit_item_id = ref(null);

  let editReturn = (item)=>{   
    showEditModel.value = true
    edit_item_id.value = item.id
    edit_quantity.value = item.quantity;
    edit_phone.value = item.buyer_phone;
  }

  let updateReturn = async ()=>{
    try {
        let payload = {
            quantity :  Number(edit_quantity.value),
            buyer_phone : string(edit_phone.value),
        }

        let response = await axios.put(`/return/${edit_item_id.value}`,payload);
        if(response?.data?.status === 200){
             showEditModel.value = false;
            Swal.fire({
                toast : true,
                text : response?.data?.message ?? "Return update succesfully",
                timer : 1000,
                timerProgressBar : true,
                position : "top-end",
                icon : "success",
                showConfirmButton : false,
            });
             fetchReturns();
             filteredCategory.value = ref(null);
             selectedProduct.value = null;
             returnedQuantity.value = null;
            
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
         showEditModel.value = false;
    }
  }

  export function useReturn() {
    return {
        updateReturn,
        editReturn,
        deleteReturn,
        fetchReturns,
        returnProduct,
        filteredCategory,
        selectedProduct,
        returnedQuantity,
        buyerPhone,
        returns,
        edit_quantity, 
        edit_phone, 
        showEditModel, 
    }
  }