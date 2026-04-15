import { configureStore } from "@reduxjs/toolkit";
import ProductReducer from "./slice/products";
import CartReducer from "./slice/cart";
import CounterReducer from "./slice/counter";
import BillingReducer from "./slice/billing";
import type { RootReducer } from "../utils/interfaces";

const rootReducer: RootReducer = {
  products: ProductReducer,
  cart: CartReducer,
  counter: CounterReducer,
  billing: BillingReducer,
};

const store = configureStore({
  reducer: rootReducer,
});

export default store;
