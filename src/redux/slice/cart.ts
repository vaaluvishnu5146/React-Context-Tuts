import { createSlice } from "@reduxjs/toolkit";
import type { CartItem } from "../../types/interfaces";

const CartSlice = createSlice({
  name: "cart",
  initialState: {
    cart_list: [],
    cart_count: 0,
  },
  reducers: {
    incrementQuantity: (state, action) => {
      let cartCopy: Array<CartItem> = [...state.cart_list].map((e) => {
        if (e.id === action.payload.id) {
          return { ...e, quantity: e.quantity + 1 };
        }
        return e;
      });
      state.cart_list = cartCopy;
    },
    decrementQuantity: (state, action) => {
      let cartCopy: Array<CartItem> = [...state.cart_list].map((e) => {
        if (e.id === action.payload.id) {
          return { ...e, quantity: e.quantity - 1 };
        }
        return e;
      });
      state.cart_list = cartCopy;
    },
    addToCart: (state, action) => {
      console.log(action);
      state.cart_list.push({ ...action.payload.product, quantity: 1 });
      state.cart_count = state.cart_count + 1;
    },
  },
});

const CartReducer = CartSlice.reducer;

export const { addToCart, incrementQuantity, decrementQuantity } =
  CartSlice.actions;

export default CartReducer;
