import { configureStore } from "@reduxjs/toolkit";
import  todoReducer  from "../redux/features/todos/todoSlice";
import preferenceReducer from '../redux/features/preferences/preferenceSlice'
const store = configureStore({
  reducer: {
    todos: todoReducer,
    preference: preferenceReducer,
  },
});

export default store;
