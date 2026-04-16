import { configureStore } from "@reduxjs/toolkit";
import ProductReducer from "./slice/products";
import CartReducer from "./slice/cart";
import CounterReducer from "./slice/counter";
import BillingReducer from "./slice/billing";
import type { RootReducer } from "../utils/interfaces";
import OnlineProductsReducer from "./slice/onlineproducts";
import { setupListeners } from "@reduxjs/toolkit/query";
import { TodoAPI } from "../RTKQuery";

const rootReducer: RootReducer = {
  products: ProductReducer,
  cart: CartReducer,
  counter: CounterReducer,
  billing: BillingReducer,
  onlineproducts: OnlineProductsReducer,
};

const store = configureStore({
  reducer: {
    [TodoAPI.reducerPath]: TodoAPI.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(TodoAPI.middleware),
});

// optional, but required for refetchOnFocus/refetchOnReconnect behaviors
// see `setupListeners` docs - takes an optional callback as the 2nd arg for customization
setupListeners(store.dispatch);

export default store;
