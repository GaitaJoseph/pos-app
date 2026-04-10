import { ref } from "vue";
import axios from "axios";
import Swal from "sweetalert2";


   //STATE

const category_id = ref("");
const name = ref("");
const purchasingPrice = ref(parseInt(0));
const sellingPrice = ref(parseInt(0));
const size = ref("");
const quantity = ref(parseInt(0));
const description = ref("");
const supplier = ref(""); 
const amountPaidToSupplier = ref(parseInt(0));
const image = ref(null);


  // IMAGE UPLOAD

const imageUpload = (e) => {
  image.value = e.target.files[0];
};


   //CREATE PRODUCT

const addProduct = async () => {
  try {
    const formData = new FormData();

    formData.append("category_id", category_id.value);
    formData.append("name", name.value);
    formData.append("purchasingPrice", purchasingPrice.value);
    formData.append("sellingPrice", sellingPrice.value);
    formData.append("size", size.value);
    formData.append("description", description.value);
    formData.append("supplier", supplier.value);
    formData.append("amountPaidToSupplier", amountPaidToSupplier.value);
    formData.append("quantity", quantity.value);
    formData.append("image", image.value);

    const response = await axios.post("/product", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (response?.data?.status === 201) {
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        timer: 1500,
        timerProgressBar: true,
        showConfirmButton: false,
        text: "Product created successfully",
      });

      // reset form
      category_id.value = null;
      name.value = null;
      purchasingPrice.value = null;
      sellingPrice.value = null;
      size.value = null;
      quantity.value =null;
      description.value = null;
      supplier.value = null;
      amountPaidToSupplier.value = null;
      image.value = null;
    }
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Failed to create product",
      text: error.response?.data?.message || error.message,
    });
  }
};

//fetching all products for stock management

let products = ref([]);

let fetchProducts = async ()=>{
  try {
    let response = await axios.get("/product");

    if(response?.data?.status === 200){
      products.value = response?.data?.data.data;
      Swal.fire({
        toast : true,
        timer : 1000,
        timerProgressBar : true,
        showConfirmButton : false,
        icon: "success",
        position : "top-end",
        text: response.data.message?? "products fetched"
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
      icon : 'error',
      confirmButtonText : "OK"
    });
  }
}

//deleting product by id

let deleteProduct = async(id) =>{
 let results = Swal.fire({
    text: "Are you sure you want to delete this product,all data about it will be deleted !!",
    icon: "warning",
    confirmButtonText: "Ok",
    showCancelButton: true,
    cancelButtonText: "Cancel"
  });

  try {
    if((await results).isConfirmed){
    let response = await axios.delete(`/product/${id}`);

    if(response.data.status === 200){
      Swal.fire({
        toast : true,
        text: response.data.message,
        position: "top-end",
        icon:"success",
        timer:1000,
        timerProgressBar:true,
        showCancelButton:false
      });

       fetchProducts();
    }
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
      confirmButtonText: "OK",
    });
  }
}

//edit product details 

const edit_category_id = ref("");
const edit_name = ref("");
const edit_purchasingPrice = ref(parseInt(0));
const edit_sellingPrice = ref(parseInt(0));
const edit_size = ref("");
const edit_quantity = ref(parseInt(0));
const edit_description = ref("");
const edit_supplier = ref(""); 
const edit_amountPaidToSupplier = ref(parseInt(0));
const edit_image = ref(null);
const edit_id = ref(null);

let showEditDialog = ref(false);

let uploadEditedImage = (e)=>{
  edit_image.value = e.target.files[0];
}

let editProduct =  (item)=>{
  showEditDialog.value = true;

  edit_id.value = Number(item.id);
  edit_category_id.value = Number(item.category_id);
  edit_name.value = item.name;
  edit_purchasingPrice.value = Number(item.purchasingPrice);
  edit_sellingPrice.value = Number(item.sellingPrice);
  edit_size.value = item.size;
  edit_quantity.value = Number(item.quantity);
  edit_description.value = item.description;
  edit_supplier.value = item.supplier;
  edit_amountPaidToSupplier.value = Number(item.amountPaidToSupplier);
  edit_image.value = null;


}

//updating product
 let updateProduct = async (id) =>{
  if(!id  || (id !== edit_id.value) ){
      Swal.fire({
                  text : "You have not passed an id or the id of the item you are editing is different from what you selected",
                  icon : "error",
                  confirmButtonText : "OK",
                });
  } 
  let formData = new FormData();
    formData.append("category_id", edit_category_id.value);
    formData.append("name", edit_name.value);
    formData.append("purchasingPrice", edit_purchasingPrice.value);
    formData.append("sellingPrice", edit_sellingPrice.value);
    formData.append("size", edit_size.value);
    formData.append("description", edit_description.value);
    formData.append("supplier", edit_supplier.value);
    formData.append("amountPaidToSupplier", edit_amountPaidToSupplier.value);
    formData.append("quantity", edit_quantity.value);

    if (edit_image.value instanceof File) {
        formData.append("image", edit_image.value);
      }
      
    formData.append("_method", "PUT");
  try {

    let response = await axios.post(`/product/${id}`,formData,{
                        headers : {
                          "Content-Type" : "multipart/form-data"
                        }
                   });

                   if(response.data.status === 200){
                     showEditDialog.value = false;
                    Swal.fire({
                      toast : true,
                      text : response.data.message,
                      timer : 100,
                      timerProgressBar : true,
                      icon : "success",
                      position : "top-end",
                      showConfirmButton : false,
                    });
                    fetchProducts();
                   }
    
              } catch (error) {
                showEditDialog.value = false;
                 const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Something went wrong";
                Swal.fire({
                  text :message,
                  icon : "error",
                  confirmButtonText : "OK",
                });
              }

      }


   //EXPORT COMPOSABLE

export function useProduct() {
  return {
    updateProduct,
    editProduct,
    deleteProduct,
    fetchProducts,
    products,
    category_id,
    name,
    purchasingPrice,
    sellingPrice,
    size,
    description,
    supplier,
    quantity,
    amountPaidToSupplier,
    image,
    imageUpload,
    addProduct,
    showEditDialog,
    edit_id,
      edit_category_id,
      edit_name,
      edit_purchasingPrice,
      edit_sellingPrice,
      edit_size,
      edit_quantity,
      edit_description,
      edit_supplier,
      edit_amountPaidToSupplier,
      edit_image,
      uploadEditedImage,
  };
}
