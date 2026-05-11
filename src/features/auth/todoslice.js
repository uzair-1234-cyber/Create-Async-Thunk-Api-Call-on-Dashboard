import { createSlice } from "@reduxjs/toolkit";
import { getTodos } from "./todothunk";

const initialState = {
  items: [],
  loading: false,
  error: null,
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(getTodos.pending, (state) => {
        state.loading = true;
      })
      .addCase(
        getTodos.fulfilled,
        (state, action) => {
          state.items = action.payload;
          state.loading = false;
        }
      )
      .addCase(getTodos.rejected, (state) => {
        state.loading = false;
        state.error = "Error fetching todos";
      });
  },
});

export default todoSlice.reducer;
