import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getTodos = createAsyncThunk("todo/getTodos",async () => {
    const res = await axios.get("https://dummyjson.com/todos");
    return res.data.todos;
  }
);

export const deleteTodo = createAsyncThunk("todo/deleteTodo", async (id) => {
  await axios.delete(`https://dummyjson.com/todos/${id}`);
  return id;
});
