import {ref} from "vue";
import axios from "axios";
import Swal from "sweetalert2";

let totalItemsSoldToday =  ref(0);

let fetchItemsSoldToday = async ()=>{
    try{
    let response = await axios.get("/today/items/sold");
    if(response?.data?.status=== 200){
        totalItemsSoldToday.value = Number(response?.data?.data)
    }
    }catch(error){
        Swal.fire({
            icon : "warning",
            text : error?.response?.data?.message
        });
    }
}

let salesReport = ref({});

let fetchFetchSalesReport = async ()=>{
     try{
    let response = await axios.get("/daily/report");
    if(response?.data?.status=== 200){
       salesReport .value = response?.data?.data;
    }
    }catch(error){
        Swal.fire({
            icon : "warning",
            text : error?.response?.data?.message
        });
    }
}

let todaysProfit = ref(0)
let todayProfit = async ()=>{
     try{
    let response = await axios.get("/today/total/profit");
    if(response?.data?.status=== 200){
       todaysProfit .value = response?.data?.data;
    }
    }catch(error){
        Swal.fire({
            icon : "warning",
            text : error?.response?.data?.message
        });
    }
}

let mpesa = ref(0);
let cash = ref(0);
let paymentMethodAmount = async ()=>{
     try{
        let response = await axios.get("/cash/sell/today");
        if(response?.data?.status === 200){
            mpesa.value = response?.data?.data?.mpesa;
            cash.value = response?.data?.data?.cash;
    }
    }catch(error){
        Swal.fire({
            icon : "warning",
            text : error?.response?.data?.message
        });
    }
}

let currentStock = ref(0);
let fetchCurrentStock = async ()=>{
     try{
        let response = await axios.get("/current/stock/cost");
        if(response?.data?.status === 200){
            currentStock.value = response?.data?.data;         
        }
    }catch(error){
        Swal.fire({
            icon : "warning",
            text : error?.response?.data?.message
        });
    }
}

let originalStock = ref(0);
let fetchOriginalStock = async ()=>{
     try{
        let response = await axios.get("/original/stock/cost");
        if(response?.data?.status === 200){
            originalStock.value = response?.data?.data;         
        }
    }catch(error){
        Swal.fire({
            icon : "warning",
            text : error?.response?.data?.message
        });
    }
}

let damage = ref(0);
let returns = ref(0);
let fetchDamagesAndReturns = async ()=>{
     try{
        let response = await axios.get("/damage/return/cost");
        if(response?.data?.status === 200){
            damage.value = response?.data?.data?.damage;  
            returns.value = response?.data?.data?.return;       
        }
    }catch(error){
        Swal.fire({
            icon : "warning",
            text : error?.response?.data?.message
        });
    }
}

let inStock = ref(0);
let outOfStock = ref(0);
let lowOnStock = ref(0);
let product_count = ref(0);


let trackStock = async ()=>{
     try{
        let response = await axios.get("/stock/track");
        if(response?.data?.status === 200){
            inStock.value = response?.data?.data?.in_stock;  
            outOfStock.value = response?.data?.data?.out_of_stock;   
            lowOnStock.value = response?.data?.data?.low_stocked; 
            product_count.value = response?.data?.data?.product_count;     
        }
    }catch(error){
        Swal.fire({
            icon : "warning",
            text : error?.response?.data?.message
        });
    }
}

let items_low_stock = ref([]);
let items_out_stock = ref([]);
let notification = async ()=>{
     try{
        let response = await axios.get("/notification");
        if(response?.data?.status === 200){
            items_low_stock.value = response?.data?.data?.lowlyStocked;  
            items_out_stock.value = response?.data?.data?.outOfStock;       
        }
    }catch(error){
        Swal.fire({
            icon : "warning",
            text : error?.response?.data?.message
        });
    }
}

    let month_total_received = ref(0)
    let month_total_discount = ref(0)
    let month_total_owed = ref(0)
    let month_profit  = ref(0)
    let month_total_debt = ref(0)

let monthlyReport = async ()=>{
     try{
        let response = await axios.get("/monthly/report");
        if(response?.data?.status === 200){
            month_total_received.value = response?.data?.data?.total_received
            month_total_discount.value = response?.data?.data?.total_discount
            month_total_owed.value = response?.data?.data?.total_owed
            month_profit.value = response?.data?.data?.profit
            month_total_debt.value = response?.data?.data?.my_debt
        }
    }catch(error){
        Swal.fire({
            icon : "warning",
            text : error?.response?.data?.message
        });
    }
}


export function useDashboard (){
    return {
        originalStock,
        fetchOriginalStock,
        totalItemsSoldToday,
        fetchItemsSoldToday,
        salesReport,
        fetchFetchSalesReport, 
        todaysProfit,
        todayProfit ,
        paymentMethodAmount,
        cash,
        mpesa,
        currentStock,
        fetchCurrentStock,
         damage ,
         returns ,
         fetchDamagesAndReturns,
         inStock ,
        outOfStock ,
        lowOnStock ,
        trackStock ,
        product_count,
         items_low_stock ,
        items_out_stock ,
         notification, 
         month_total_received, 
        month_total_discount, 
         month_total_owed, 
         month_profit, 
         monthlyReport,
         month_total_debt, 
    }
}