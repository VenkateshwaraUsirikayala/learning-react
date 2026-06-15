import { useState } from "react";

function App() {
  const [step, setStep] = useState(1);
  const [count, setCount] = useState(0);

  const offsetDays = step * count;
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + offsetDays);

  const formatDate = (date) => {
    return date.toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const description = offsetDays === 0
    ? "Today"
    : offsetDays > 0
      ? `${offsetDays} day${Math.abs(offsetDays) === 1 ? "" : "s"} from now`
      : `${Math.abs(offsetDays)} day${Math.abs(offsetDays) === 1 ? "" : "s"} ago`;

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: 24, maxWidth: 420, margin: "0 auto" }}>
      <h1>Days Counter</h1>
      <p>Adjust the step size and count, then see the resulting future or past date.</p>

      <div style={{ marginBottom: 20, padding: 16, border: "1px solid #ddd", borderRadius: 10 }}>
        <h2 style={{ margin: "0 0 12px 0" }}>Step</h2>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button onClick={() => setStep((value) => Math.max(1, value - 1))} style={buttonStyle}>-</button>
          <span style={{ minWidth: 24, textAlign: "center" }}>{step}</span>
          <button onClick={() => setStep((value) => value + 1)} style={buttonStyle}>+</button>
        </div>
        <p style={{ margin: "12px 0 0" }}>Each count step changes the date by {step} day{step === 1 ? "" : "s"}.</p>
      </div>

      <div style={{ marginBottom: 20, padding: 16, border: "1px solid #ddd", borderRadius: 10 }}>
        <h2 style={{ margin: "0 0 12px 0" }}>Count</h2>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button onClick={() => setCount((value) => value - 1)} style={buttonStyle}>-</button>
          <span style={{ minWidth: 24, textAlign: "center" }}>{count}</span>
          <button onClick={() => setCount((value) => value + 1)} style={buttonStyle}>+</button>
        </div>
        <p style={{ margin: "12px 0 0" }}>Count controls how many step units are added or subtracted.</p>
      </div>

      <div style={{ padding: 16, border: "1px solid #aaa", borderRadius: 10, background: "#f9f9f9" }}>
        <h2 style={{ margin: "0 0 12px 0" }}>Result</h2>
        <p style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>{description}</p>
        <p style={{ margin: "8px 0 0" }}>{formatDate(targetDate)}</p>
      </div>
    </div>
  );
}

const buttonStyle = {
  width: 40,
  height: 40,
  border: "1px solid #888",
  borderRadius: 8,
  background: "white",
  cursor: "pointer",
  fontSize: 20,
};

export default App;
