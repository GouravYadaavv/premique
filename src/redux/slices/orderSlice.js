import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [
    
     {
      id: "",       // Product _id
      name: "",     // Product name
      price: 0,     // Product price
      images: [],   // Product images array
      quantity: 0,
      color: "",
    }, // string
    
  ], // [{ id, quantity, color }]
  amount: 0, // total order amount
  phone: "", // verified mobile number
  address: {
    // shipping address
    name: "",
    street: "",
    city: "",
    pincode: "",
    landmark: "",
  },

  paymentMethod: "", // COD / Prepaid
  payment: {
    // Razorpay info (only Prepaid)
    orderId: "",
    paymentId: "",
    signature: "",
  },
  status: "pending", // Order status for frontend tracking
};


const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload;
           
    },

    setPhone: (state, action) => {
      state.phone = action.payload;
 
    },
    setAddress: (state, action) => {
      state.address = { ...state.address, ...action.payload };
          
    },
 
   
    resetOrder: () => initialState,
  },
});

export const {
  setProducts,
  setAmount,
  setPhone,
  setAddress,
  setPaymentMethod,
  setPayment,
  setStatus,
  resetOrder,
} = orderSlice.actions;

export default orderSlice.reducer;
