# Redux in a nutshell

A small React app I built to explain how Redux works. It has one store with two slices (a counter and a todo list), and the page shows what happens behind the scenes: every action you dispatch and the whole store state, updating live.

Built with React, Vite, Redux Toolkit and React Redux. Plain JavaScript, no TypeScript.

## Screenshots

| Desktop | Phone |
|:---:|:---:|
| <img src="image1.jpg" width="560" alt="Counter, todo list, the dispatched actions log and the live store state"> | <img src="image2.jpg" width="200" alt="The same page on a phone"> |

## How Redux works

```
Component ──dispatch(action)──► Store ──► Reducer(state, action) ──► new state
    ▲                                                                   │
    └──────────────────── useSelector re-renders ◄─────────────────────┘
```

1. **Store**: one object that holds the whole app state. Here it's `{ counter, todos, log }` ([src/app/store.js](src/app/store.js)).
2. **Action**: a plain object that says what happened, like `{ type: "counter/increment" }` or `{ type: "todos/addTodo", payload: { id, text, done } }`.
3. **Reducer**: a function `(state, action) => newState`. It never changes the old state; it returns a new one.
4. **dispatch**: sends an action to the store. The store runs the reducers and saves the new state.
5. **useSelector**: reads a value from the store. The component re-renders only when that value changes.

Data only flows one way, so you always know where a change came from.

## What's in the code

**A slice** ([src/features/counter/counterSlice.js](src/features/counter/counterSlice.js)): `createSlice` puts the state, the reducers and the action creators in one place.

```js
const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1; // looks like mutation, but Immer turns it into a new state
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
    },
  },
});

export const { increment, incrementByAmount } = counterSlice.actions;
export const selectCount = (state) => state.counter.value;
export default counterSlice.reducer;
```

**The store** ([src/app/store.js](src/app/store.js)):

```js
export const store = configureStore({
  reducer: { counter: counterReducer, todos: todosReducer, log: logReducer },
});
```

**Providing it** ([src/main.jsx](src/main.jsx)): wrap the app in `<Provider store={store}>` once.

**Using it in a component** ([src/features/counter/Counter.jsx](src/features/counter/Counter.jsx)):

```jsx
const count = useSelector(selectCount);
const dispatch = useDispatch();

<button onClick={() => dispatch(increment())}>+</button>
```

### Things to notice on the page

- **The header counts** (`Count` and `Todos left`) come from [Summary.jsx](src/components/Summary.jsx), which is nowhere near the counter or the todo list and gets no props. It stays in sync because it reads from the same store.
- **The todos slice** uses a `prepare` callback, so the component only passes the text and the slice adds the `id` and `done` fields.
- **Dispatched actions**: the log slice has no actions of its own. It listens to every `counter/` and `todos/` action with `addMatcher`. That's a good way to see that every action reaches every reducer, and each reducer decides whether it cares.
- **Store state** prints the whole store as JSON, so you can watch it change after each click.

## Run it locally

You need Node.js 18 or newer.

```bash
git clone https://github.com/balankdharan/react-redux.git
cd react-redux
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

To make a production build: `npm run build` (output goes to `dist/`).

## Project structure

```
src/
  app/store.js                 configureStore with the three slices
  features/counter/            counterSlice.js + Counter.jsx
  features/todos/              todosSlice.js + Todos.jsx
  features/log/                logSlice.js (listens to all actions) + ActionLog.jsx
  components/
    HowItWorks.jsx             the five-step flow at the top
    Summary.jsx                header counts, read straight from the store
    StateViewer.jsx            the live store state
  App.jsx
  main.jsx                     <Provider store={store}>
```
