import { createSlice } from "@reduxjs/toolkit";

const TodoSlice = createSlice({
  name: "todo",
  initialState: {},
  reducers: {},
});

const TodoReducer = TodoSlice.reducer;

export default TodoReducer;
