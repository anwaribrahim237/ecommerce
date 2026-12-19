import { configureStore } from "@reduxjs/toolkit";
// import cartReducer from "../feature/cart/cartSlice";
import cartSlice from "./feature/cart/cartSlice";
import authReducer from "./feature/auth/authSlice";

export const store = configureStore({
  reducer: {
    cart: cartSlice,
    auth: authReducer,
  },
});
