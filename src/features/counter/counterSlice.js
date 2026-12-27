import { createSlice } from "@reduxjs/toolkit";

// A slice = one piece of state + the reducers that change it.
// createSlice also generates an action creator for every reducer.
const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    // Redux Toolkit uses Immer, so "mutating" code here is safe:
    // it produces a new state object behind the scenes.
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
    reset: (state) => {
      state.value = 0;
    },
  },
});

export const { increment, decrement, incrementByAmount, reset } = counterSlice.actions;

// Selectors read a value out of the whole state.
export const selectCount = (state) => state.counter.value;

export default counterSlice.reducer;
