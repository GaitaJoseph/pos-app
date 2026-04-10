// file location: composables/inventory/inventory.js

import { ref, computed } from "vue";

import axios from "axios";
import Swal from "sweetalert2";

let products = ref([]);

let fetchInventory = async () => {
  try {
    const response = await axios.get("/product");

    if (response.data.status === 200) {
       products.value = response?.data?.data.data;
      Swal.fire({
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 1000,
        timerProgressBar: true,
        icon: "success",
        text: "Inventory fetched successfully",
      });
    }
  } catch (error) {
    Swal.fire({
      icon: "error",
      confirmButtonText: "OK",
      text: error.response?.data?.message || error.message,
    });
  }
};

let cart = ref([]);

const addToCart = (item) => {
  const availableStock = Number(item.quantity);

  // Out of stock
  if (availableStock === 0) {
    Swal.fire({
      text: "This item is out of stock",
      icon: "warning",
      confirmButtonText: "OK",
    });
    return;
  }

  const existingItem = cart.value.find(
    cartItem => cartItem.id === item.id
  );

  // If already in cart, check stock limit
  if (existingItem) {
    if (existingItem.quantity + 1 > availableStock) {
      Swal.fire({
        text: "No more stock available",
        icon: "warning",
        confirmButtonText: "OK",
      });
      return;
    }
    existingItem.quantity += 1;
    existingItem.sub_total =
      existingItem.quantity * Number(item.sellingPrice || 0);
  } 
  // If not in cart yet
  else {
    cart.value.push({
      ...item,
      quantity: 1,
      sub_total: Number(item.sellingPrice || 0),
    });
      Swal.fire({
      toast: true,
      timer: 1000,
      timerProgressBar : true,
      position : "top-end",
      showConfirmButton: false,
      text: "Item added to cart",
      icon: "success",
    });
    
  }
};

const removeFromCart = (item) => {
  const index = cart.value.findIndex(
    cartItem => cartItem.id === item.id
  );

  if (index !== -1) {
    cart.value.splice(index, 1);

    Swal.fire({
      toast: true,
      timer: 1000,
      timerProgressBar : true,
      position : "top-end",
      showConfirmButton: false,
      text: "Item removed from the cart",
      icon: "success",
    });
  }
};

let increaseItem = (itemInCart) => {
  // Find the cart item by ID
  let cartItem = cart.value.find(i => i.id === itemInCart.id);
  if (!cartItem) return;

  // Find original inventory item by ID
  let originalItem = products.value.find(i => i.id === itemInCart.id);
  if (!originalItem) return;

  // Check against stock
  if (cartItem.quantity + 1 > originalItem.quantity) {
    Swal.fire({
      text: "This item is over in your stock",
      icon: "warning",
      confirmButtonText: "OK",
    });
    return;
  }

  // Increase quantity and update subtotal
  cartItem.quantity += 1;
  cartItem.sub_total = cartItem.quantity * Number(cartItem.sellingPrice || 0);
};

let decreaseItem = (item)=>{
  let cartItem = cart.value.find( (i)=>{
    return i.id === item.id;
  });

  if(cartItem){
    cartItem.quantity -=1;
    if(cartItem.quantity < 1){
        removeFromCart(item);
        Swal.fire({
          toast : true,
          text : "item removed from cart",
          timer : 1000,
          timerProgressBar : true,
          position : "top-end",
          showConfirmButton : false,
          icon : "warning"
        })
    }
    cartItem.sub_total = cartItem.quantity * cartItem.sellingPrice;
  }
}

// Reactive totals
const cartCount = computed(() =>
  cart.value.reduce((acc, item) => acc + Number(item.quantity), 0)
);
const cartTotal = computed(() =>
  cart.value.reduce((acc, item) => acc + Number(item.sub_total), 0)
);

// Payment inputs

let paymentMethod = ref(null); // Payment method selected by user
let customerPhone = ref("");
let customerName = ref("");
let discount = ref(0)

const expectedPayment = computed(() => {
  return cartTotal.value - Number(discount.value || 0);
});

const amountPaid = ref(0);

let saveSale = async ()=>{
  if (!cart.value.length) {
    Swal.fire({
      text: "Cart is empty",
      icon: "warning",
      confirmButtonText: "OK",
    });
    return;
  }

  let items = cart.value.map( (item)=>{
    return {
      product_id : item.id,
      quantity : item.quantity,
    }
  });

  const payload = {
    items,
    paidAmount: Number(amountPaid.value || 0),
    paymentmethod: paymentMethod.value,
    buyerPhone: customerPhone.value,
    buyerName: customerName.value,
    discount: Number(discount.value || 0),
    cartTotal: cartTotal.value,
  };

  try {
    let response = await axios.post("/sell", payload);

    if(response.data.status === 200){
        let results = Swal.fire({
          text : " Do you want to print receipt",
          icon : "warning",
          confirmButtonText : "OK",
          showCancelButton : true,
          cancelButtonText : "Cancel",
        });

        if((await results).isConfirmed){
           await printReceipt()
        }

      cart.value = [];
      paymentMethod.value = "" 
      customerPhone.value = "" 
      customerName.value ="" 
      discount.value = "" 
      
      Swal.fire({
        icon: "success",
        text: "Sale saved successfully",
        confirmButtonText: "OK",
      });
    }
    
  } catch (error) {
    Swal.fire({
      icon: "error",
      text: error.response?.data?.message || error.message,
      confirmButtonText: "OK",
    });
  }
  
}
//receipt printing functionality
let receiptRef = ref()
const printReceipt = () => {
  if (!receiptRef.value) return;

  // Open a new window
  const printWindow = window.open('', '', 'width=800,height=600');

  // Write receipt content
  printWindow.document.write(`
    <html>
      <head>
        <title>Gtech Shop Receipt</title>
      </head>
      <body>
        ${receiptRef.value.innerHTML}
      </body>
    </html>
  `);

  printWindow.document.close();
  printWindow.focus();
  printWindow.print();
  printWindow.close();
};

export function useInventory() {
  return {
    products,
    fetchInventory,
    addToCart,
    removeFromCart,
    increaseItem,
    decreaseItem,
    cart,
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
     receiptRef,
  }
}
