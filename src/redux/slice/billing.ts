import { createSlice } from "@reduxjs/toolkit";

const BillingSlice = createSlice({
  name: "billing",
  initialState: {
    subTotal: 0,
    grandTotal: 0,
  },
  reducers: {},
});

const BillingReducer = BillingSlice.reducer;

export default BillingReducer;
