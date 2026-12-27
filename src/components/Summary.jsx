import { useSelector } from "react-redux";
import { selectCount } from "../features/counter/counterSlice";
import { selectRemaining } from "../features/todos/todosSlice";

// This header sits far away from Counter and Todos and gets no props,
// yet it stays up to date because it reads straight from the store.
export default function Summary() {
  const count = useSelector(selectCount);
  const remaining = useSelector(selectRemaining);

  return (
    <div className="summary">
      <span>Count: <strong>{count}</strong></span>
      <span>Todos left: <strong>{remaining}</strong></span>
    </div>
  );
}
