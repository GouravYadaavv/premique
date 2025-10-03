import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./slices/authSlice"
import cartSlice from "./slices/cartSlice";
import productSlice from "./slices/productSlice";
import orderSlice from "./slices/orderSlice";
import redirectSlice from "./slices/redirectSlice";



export const store = configureStore({
  reducer: {
    auth: authSlice,
    cart: cartSlice,
    product: productSlice,
    order: orderSlice,
    redirect: redirectSlice,
  },
});