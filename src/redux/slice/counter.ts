import { createSlice } from "@reduxjs/toolkit";

export interface CounterType {
  value: number;
}

const CounterSlice = createSlice({
  name: "counter",
  initialState: {
    value: 0,
  },
  reducers: {
    increment: (state, action) => {
      console.log("Increment working");
      state.value = state.value + 1;
    },
    decrement: (state, action) => {
      console.log("Decrement working");
      state.value = state.value - 1;
    },
  },
});

const CounterReducer = CounterSlice.reducer;

export const { increment, decrement } = CounterSlice.actions;

export default CounterReducer;
