import { createSlice, nanoid } from "@reduxjs/toolkit";

const todosSlice = createSlice({
  name: "todos",
  initialState: {
    items: [
      { id: "1", text: "Read how a slice works", done: true },
      { id: "2", text: "Dispatch an action", done: false },
    ],
  },
  reducers: {
    // "prepare" builds the payload before the reducer runs,
    // so the component only has to pass the text.
    addTodo: {
      reducer: (state, action) => {
        state.items.push(action.payload);
      },
      prepare: (text) => ({ payload: { id: nanoid(), text, done: false } }),
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find((t) => t.id === action.payload);
      if (todo) todo.done = !todo.done;
    },
    removeTodo: (state, action) => {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    clearCompleted: (state) => {
      state.items = state.items.filter((t) => !t.done);
    },
  },
});

export const { addTodo, toggleTodo, removeTodo, clearCompleted } = todosSlice.actions;

export const selectTodos = (state) => state.todos.items;
export const selectRemaining = (state) => state.todos.items.filter((t) => !t.done).length;

export default todosSlice.reducer;
