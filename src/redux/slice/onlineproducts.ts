import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchOnlineProducts } from "../../services/online.products.service";

export const asyncFetchOnlineProducts = createAsyncThunk(
  "onlineproducts/FETCH_ONLINE_PRODUCTS",
  async (payload, thunkAPI) => {
    const response = await fetchOnlineProducts();
    if (response.status === 200) {
      const data = await response.json();
      return { data };
    } else {
      return { data: [], error: "404 Not Found" };
    }
  }
);

export const asyncDummyThunk = createAsyncThunk(
  "onlineproducts/FETCH_DUMMY",
  async (payload, thunkAPI) => {
    return new Promise((resolve, reject) => {
      if (payload.id > 1) {
        resolve("Data fetched");
      } else {
        reject("Error fetching data");
      }
    });
  }
);

const OnlineProductSlice = createSlice({
  name: "online_products",
  initialState: {
    loading: false,
    product_list: [],
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(asyncFetchOnlineProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.product_list = [...action.payload.data];

      if (action.payload?.error) {
        state.error = action.payload?.error;
      }
    });
    builder.addCase(asyncFetchOnlineProducts.pending, (state, action) => {
      state.loading = true;
    });
    builder.addCase(asyncFetchOnlineProducts.rejected, (state, action) => {
      console.log("Error ==> ", action);
    });

    // asyncDummyThunk
    builder.addCase(asyncDummyThunk.fulfilled, (state, action) => {
      console.log(action);
    });
    builder.addCase(asyncDummyThunk.pending, (state, action) => {
      console.log(action);
    });
    builder.addCase(asyncDummyThunk.rejected, (state, action) => {
      console.error(action);
    });
  },
});

const OnlineProductsReducer = OnlineProductSlice.reducer;

export default OnlineProductsReducer;
