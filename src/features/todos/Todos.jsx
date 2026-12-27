import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, clearCompleted, removeTodo, selectTodos, toggleTodo } from "./todosSlice";

export default function Todos() {
  const todos = useSelector(selectTodos);
  const dispatch = useDispatch();
  const [text, setText] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch(addTodo(text.trim()));
    setText("");
  };

  return (
    <section className="card">
      <h2>Todos</h2>
      <p className="hint">
        A second slice in the same store. Actions carry a <code>payload</code>, like the todo text
        or its id.
      </p>
      <form className="row" onSubmit={submit}>
        <input
          placeholder="What needs doing?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button disabled={!text.trim()}>Add</button>
      </form>
      <ul className="todos">
        {todos.map((todo) => (
          <li key={todo.id} className={todo.done ? "done" : ""}>
            <label>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => dispatch(toggleTodo(todo.id))}
              />
              <span>{todo.text}</span>
            </label>
            <button
              className="icon"
              onClick={() => dispatch(removeTodo(todo.id))}
              aria-label={`Remove ${todo.text}`}
            >
              ×
            </button>
          </li>
        ))}
        {todos.length === 0 && <li className="empty">Nothing here. Add a todo above.</li>}
      </ul>
      <button className="ghost" onClick={() => dispatch(clearCompleted())}>
        Clear completed
      </button>
    </section>
  );
}
