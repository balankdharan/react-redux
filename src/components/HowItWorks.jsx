const STEPS = [
  { title: "Component", text: "A click calls dispatch(action)" },
  { title: "Action", text: "A plain object: { type, payload }" },
  { title: "Reducer", text: "(state, action) → new state" },
  { title: "Store", text: "Saves the new state" },
  { title: "useSelector", text: "Components that read it re-render" },
];

export default function HowItWorks() {
  return (
    <section className="flow" aria-label="How Redux works">
      {STEPS.map((step, i) => (
        <div className="step" key={step.title}>
          <span className="num">{i + 1}</span>
          <strong>{step.title}</strong>
          <span>{step.text}</span>
        </div>
      ))}
    </section>
  );
}
