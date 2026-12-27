import { useSelector } from "react-redux";

// Shows the whole store, live. Any component can read any part of it.
export default function StateViewer() {
  const state = useSelector((s) => ({ counter: s.counter, todos: s.todos }));

  return (
    <section className="card">
      <h2>Store state</h2>
      <p className="hint">
        The single source of truth. Reducers return a new version of this after every action.
      </p>
      <pre className="state">{JSON.stringify(state, null, 2)}</pre>
    </section>
  );
}
