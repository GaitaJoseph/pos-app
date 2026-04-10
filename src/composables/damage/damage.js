import {ref} from "vue";

import axios from "axios";

import Swal from "sweetalert2";

   let filteredCategory = ref(null);
   let selectedProduct = ref(null);
   let damageQuantity = ref(0);
   let damages = ref([]);
   let showEditModel = ref(false);
   let edit_quantity = ref(null);
   let edit_name = ref(null);
   let edit_product_id = ref(null);
   

   let saveDamagedItem = async ()=>{
        try {
            let response = await axios.post("/damage",{
                product_id : selectedProduct.value,
                quantity : damageQuantity.value,
            })

            if(response?.data?.status === 200){
                fetchDamages()
                Swal.fire({
                    toast : true,
                    text : response?.data?.message,
                    timer : 1000,
                    timerProgressBar : true,
                    position : "top-end",
                    icon : "success",
                    showConfirmButton : false,
                });

                filteredCategory.value = null;
                selectedProduct.value = null;
                damageQuantity.value = null;
            }
        } catch (error) {
            Swal.fire({
                text : error,
                confirmButtonText : "OK"
            });
        }
   }

   let fetchDamages = async()=>{
         try {
            let response =await axios.get("/damage");

            if(response?.data?.status === 200){
                console.log(response.data.data)
                damages.value = response?.data?.data
                Swal.fire({
                    toast : true,
                    text : response?.data?.message,
                    timer : 1000,
                    timerProgressBar : true,
                    position : "top-end",
                    icon : "success",
                    showConfirmButton : false,
                });
            }
        } catch (error) {
             const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Something went wrong";
            Swal.fire({
                text : message,
                confirmButtonText : "OK"
            });
        }
   }

   let deleteDamage = async(id)=>{
        try {
        
                let results =  Swal.fire({
                    text: "Are you sure you want to delete? \n This will restore one of the damaged item after each delete ",
                    showCancelButton : true,
                    cancelButtonText : "CANCEL",
                    confirmButtonText : "OK"
                });
        
              if((await results).isConfirmed){
                  let response = await axios.delete(`/damage/${id}`);
                   if(response?.data?.status === 200){
                    fetchDamages();
                    Swal.fire({
                        toast : true,
                        text : response?.data?.message ?? "damage deleted succesfully",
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

   let editDamage = (item)=>{
       edit_product_id.value = item.id;
       edit_quantity.value = item.quantity;
       edit_name = item.name;
       showEditModel.value = true
   }

   let updateDamage = async ()=>{

    try {
            let payload = {
                quantity :  Number(edit_quantity.value),
            }
    
            let response = await axios.put(`/damage/${edit_product_id.value}`,payload);
            if(response?.data?.status === 200){
                 fetchDamages();
                 showEditModel.value = false;
                Swal.fire({
                    toast : true,
                    text : response?.data?.message ?? "Damage update succesfully",
                    timer : 1000,
                    timerProgressBar : true,
                    position : "top-end",
                    icon : "success",
                    showConfirmButton : false,
                });
                
                filteredCategory.value = ref(null);
                selectedProduct.value = null;
                damageQuantity.value = null;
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

   export function useDamage(){
    return {
       damages,
       filteredCategory,
       selectedProduct,
       damageQuantity,
       showEditModel, 
       saveDamagedItem,
       deleteDamage,
       updateDamage,
       editDamage,
       fetchDamages,
       edit_quantity,
    }
   }