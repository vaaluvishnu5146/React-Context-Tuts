import type { Reducer } from "@reduxjs/toolkit";
import type { Product } from "../types/interfaces";

export interface RootReducer {
  products: Reducer<{
    product_list: {
      id: number;
      title: string;
      price: number;
      image: string;
    }[];
  }>;
  cart: Reducer<any>;
  counter: Reducer<any>;
  billing: Reducer<any>;
  onlineproducts: Reducer<any>;
}

export interface ProductSlice {}
