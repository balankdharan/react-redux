import { useSelector } from "react-redux";
import { selectLog } from "./logSlice";

export default function ActionLog() {
  const log = useSelector(selectLog);

  return (
    <section className="card">
      <h2>Dispatched actions</h2>
      <p className="hint">
        Each click sends a plain object <code>{"{ type, payload }"}</code> to the store. Newest first.
      </p>
      {log.length === 0 ? (
        <p className="empty">Click something to see its action here.</p>
      ) : (
        <ol className="log">
          {log.map((entry) => (
            <li key={entry.at + entry.type}>
              <code className="type">{entry.type}</code>
              {entry.payload !== undefined && (
                <code className="payload">{JSON.stringify(entry.payload)}</code>
              )}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
