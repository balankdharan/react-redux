import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice";
import todosReducer from "../features/todos/todosSlice";
import logReducer from "../features/log/logSlice";

// The store holds the whole app state in one object:
// { counter: {...}, todos: {...}, log: [...] }
// Each key is managed by its own slice reducer.
export const store = configureStore({
  reducer: {
    counter: counterReducer,
    todos: todosReducer,
    log: logReducer,
  },
});
