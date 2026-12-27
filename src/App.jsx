import Counter from "./features/counter/Counter";
import Todos from "./features/todos/Todos";
import ActionLog from "./features/log/ActionLog";
import StateViewer from "./components/StateViewer";
import Summary from "./components/Summary";
import HowItWorks from "./components/HowItWorks";

export default function App() {
  return (
    <div className="page">
      <header className="header">
        <div>
          <h1>Redux in a nutshell</h1>
          <p className="muted">
            One store, a few slices, and data that flows in one direction.
          </p>
        </div>
        <Summary />
      </header>

      <HowItWorks />

      <div className="grid">
        <Counter />
        <Todos />
        <ActionLog />
        <StateViewer />
      </div>
    </div>
  );
}
