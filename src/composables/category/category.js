import { ref } from "vue";
import axios from "axios";
import Swal from "sweetalert2";

const name = ref("");
const categories = ref([]);

const postCategory = async () => {
  if (!name.value.trim()) {
    Swal.fire({
      icon: "warning",
      text: "Category name is required",
    });
    return;
  }

  try {
    const response = await axios.post("/category", {
      category: name.value,
    });

    if (response?.data?.status === 201) {
      name.value = "";

      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        text: "Category saved",
      });

      //updating our category list 
      fetchCategories();
    }
  } catch (error) {
     const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Something went wrong";

    Swal.fire({
      title: "Error uploading category!",
      text: message,
      icon: "error",
    });
  }
};

const fetchCategories = async () => {
  try {
    const response = await axios.get("/category");

    if (response?.data?.status === 200) {
      categories.value = response.data.data;

      Swal.fire({
        toast: true,
        timer: 1000,
        timerProgressBar: true,
        icon: "success",
        showConfirmButton: false,
        position: "top-end",
        text: "Categories fetched",
      });
    }
  } catch (error) {
    Swal.fire({
      text: error.response?.data?.message || error.message,
      icon: "error",
      confirmButtonText: "OK",
    });
  }
};

const deleteCategory = async (id) => {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  });

  if (result.isConfirmed) {
    try {
      const response = await axios.delete(`/category/${id}`);
      if (response?.data?.status === 200) {
        Swal.fire("Deleted!", "Category deleted successfully", "success");
        fetchCategories();
      }
    } catch (error) {
      Swal.fire("Error!", error.response?.data?.message || error.message, "error");
    }
  }
};

let category = ref({});

let showEditModel = ref(false)

let fetchCategory = async (id) => {
  try {
    const response = await axios.get(`/category/${id}`);
    if (response?.data?.status === 200) {
      category.value = response.data.data; // populate modal fields
      showEditModel.value = true;          // open modal
    }
  } catch (error) {
    Swal.fire("Error!", error.response?.data?.message || error.message, "error");
  }
};


const updateCategory = async (id) => {
 try {
  let response = await axios.put(`/category/${id}`,{
    category: category.value.categoryName
  });

  if(response?.data?.status === 200){
    Swal.fire({
      toast : true,
      icon : "success",
      timer : 1000,
      timerProgressBar : true,
      text: "category successfuly updated",
      position : "top-end",
      showConfirmButton: false
    }).then( ()=>{
       fetchCategories();
      showEditModel.value = false;
    });
  }
 } catch (error) {
   const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Something went wrong";
    Swal.fire({
      icon : "error",
      text: message,
      confirmButtonText: "OK"
    })
      showEditModel.value = false;
   
 }
}


export function useCategory() {
  return {
    name,
    categories,
    category,
    showEditModel,
    postCategory,
    fetchCategories,
    deleteCategory,
    fetchCategory,
    updateCategory
  };
}
