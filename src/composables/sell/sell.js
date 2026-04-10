import { ref, computed, reactive } from "vue";
import Swal from "sweetalert2";
import axios from "axios";

// =====================
// STATE
// =====================
const sells = ref([]);
const customersWithBalance = ref([]);
const details = ref([]);
const showDetails = ref(false);
const showEditForm = ref(false);

// ✅ FIXED: use reactive instead of nested refs
const edit_items = reactive({
  id: null,
  buyer_name: "",
  buyer_phone: "",
  paymentMethod: "",
  discount: 0,
  paid_amount: 0,
  sale_items: [],
});

// =====================
// FETCH SELLS
// =====================
const fetchSells = async () => {
  try {
    const response = await axios.get("/sell");
    if (response.data.status === 200) {
      sells.value = response.data.data.data;
    }
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error",
      text:
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Failed to fetch sells",
    });
  }
};

// =====================
// FETCH CUSTOMERS WITH BALANCE
// =====================
const customersWithBalances = async () => {
  try {
    const response = await axios.get("/sell/balance");
    if (response.data.status === 200) {
      customersWithBalance.value = response.data.data.data.map((item) => ({
        ...item,
        editableBalance: item.balance,
      }));
    }
  } catch (error) {
    Swal.fire({
      icon: "warning",
      text: error?.response?.data?.message || error.message || error,
    });
  }
};

// =====================
// UPDATE BALANCE
// =====================
const updateBalance = async (item) => {
  if (!item) return;

  const amount = Number(item.editableBalance);

  if (amount <= 0 || amount > item.balance) {
    Swal.fire("Error", "Invalid amount", "error");
    return;
  }

  try {
    const response = await axios.put(`/sell/reduce/balance/${item.id}`, {
      balancePaid: amount,
    });

    item.balance -= amount;
    item.editableBalance = item.balance;

    Swal.fire({
      toast: true,
      text: response.data.message ?? "Balance updated",
      showConfirmButton: false,
      timer: 1000,
      timerProgressBar: true,
      position: "top-end",
      icon: "success",
    });

    await customersWithBalances();
    await fetchSells()
  } catch (error) {
    Swal.fire({
      icon: "error",
      text: error?.response?.data?.message || error.message || error,
    });
  }
};

// =====================
// SALE DETAILS
// =====================
const viewDetails = async (id) => {
  try {
    const response = await axios.get(`/sell/${id}`);
    if (response.data.status === 200) {
      details.value = response.data.data;
      showDetails.value = true;
    }
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "Error",
      text:
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Failed to load details",
    });
    showDetails.value = false;
  }
};

// =====================
// COMPUTED VALUES
// =====================

// ✅ This now matches your template usage
const cartTotal = computed(() =>
  edit_items.sale_items.reduce(
    (sum, si) =>
      sum + (Number(si.quantity) || 0) * (Number(si.unit_price) || 0),
    0
  )
);

const balance = computed(
  () =>
    cartTotal.value - (Number(edit_items.paid_amount) || 0) - (Number(edit_items.discount) || 0)
);

// =====================
// EDIT SALE
// =====================
const editSell = (item) => {
  edit_items.id = item.id;
  edit_items.buyer_name = item.buyer_name;
  edit_items.buyer_phone = item.buyer_phone;
  edit_items.paymentMethod = item.paymentMethod;
  edit_items.discount = Number(item.discount || 0);
  edit_items.paid_amount = Number(item.paid_amount || 0);
  edit_items.sale_items = item.sale_items.map((si) => ({ ...si }));

  showEditForm.value = true;
};

// =====================
// UPDATE SALE
// =====================
const updateSale = async () => {
  if (!edit_items.id) return;

  const payload = {
    buyerName: edit_items.buyer_name,
    buyerPhone: edit_items.buyer_phone,
    paymentmethod: edit_items.paymentMethod,
    discount: Number(edit_items.discount),
    paidAmount: Number(edit_items.paid_amount),
    cartTotal: cartTotal.value,
    balance: balance.value,
    items: edit_items.sale_items.map((si) => ({
      product_id: si.product_id,
      quantity: Number(si.quantity),
      unit_price: Number(si.unit_price),
    })),
  };

  try {
    await axios.put(`/sell/${edit_items.id}`, payload);

    Swal.fire({
      icon: "success",
      text: "Sale updated successfully!",
    });

    showEditForm.value = false;
    await fetchSells();
    await customersWithBalances();
  } catch (error) {
    Swal.fire({
      icon: "error",
      text: error?.response?.data?.message || error.message || error,
    });
  }
};

// =====================
// DELETE SALE
// =====================
const deleteSell = async (id) => {
  try {
    const response = await axios.delete(`/sell/${id}`);

    if (response?.data?.status === 200) {
      fetchSells();

      Swal.fire({
        toast: true,
        text: response?.data?.message,
        timer: 1000,
        timerProgressBar: true,
        position: "top-end",
        icon: "success",
      });
    }
  } catch (error) {
    Swal.fire({
      icon: "error",
      text:
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Something went wrong",
    });
  }
};

// =====================
// EXPORT
// =====================
export function useSell() {
  return {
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
    balance,     
  };
}
