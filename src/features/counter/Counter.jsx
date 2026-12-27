import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, incrementByAmount, reset, selectCount } from "./counterSlice";

export default function Counter() {
  // useSelector reads from the store and re-renders this component when the value changes.
  const count = useSelector(selectCount);
  // useDispatch gives us the function that sends actions to the store.
  const dispatch = useDispatch();
  const [amount, setAmount] = useState(5);

  return (
    <section className="card">
      <h2>Counter</h2>
      <p className="hint">
        <code>useSelector(selectCount)</code> reads the value, buttons call{" "}
        <code>dispatch(increment())</code>.
      </p>
      <div className="count">{count}</div>
      <div className="row">
        <button onClick={() => dispatch(decrement())} aria-label="Decrement">−</button>
        <button onClick={() => dispatch(increment())} aria-label="Increment">+</button>
        <button className="ghost" onClick={() => dispatch(reset())}>Reset</button>
      </div>
      <div className="row">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          aria-label="Amount"
        />
        <button onClick={() => dispatch(incrementByAmount(Number(amount) || 0))}>
          Add amount
        </button>
      </div>
    </section>
  );
}
