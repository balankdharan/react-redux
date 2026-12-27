import { createSlice } from "@reduxjs/toolkit";

// Every dispatched action goes to every reducer in the store.
// This slice has no actions of its own: it just listens to the
// counter and todos actions and records them, to show that idea.
const isAppAction = (action) =>
  action.type.startsWith("counter/") || action.type.startsWith("todos/");

const logSlice = createSlice({
  name: "log",
  initialState: [],
  reducers: {},
  extraReducers: (builder) => {
    builder.addMatcher(isAppAction, (state, action) => {
      state.unshift({ type: action.type, payload: action.payload, at: Date.now() });
      if (state.length > 8) state.pop();
    });
  },
});

export const selectLog = (state) => state.log;

export default logSlice.reducer;
