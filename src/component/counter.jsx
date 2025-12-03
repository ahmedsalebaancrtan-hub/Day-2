import { useEffect, useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [history, setHistory] = useState([]);
  const [isAuto, setIsAuto] = useState(false);

  // Increment with history
  const handleIncrement = () => {
    setHistory([...history, count]);
    setCount(prev => prev + step);
  };

  // Undo logic (non-mutating)
  const handleUndo = () => {
    if (history.length === 0) return;

    const lastValue = history[history.length - 1];
    const newHistory = history.slice(0, -1);

    setCount(lastValue);
    setHistory(newHistory);
  };

  // Auto increment
  useEffect(() => {
    let interval;

    if (isAuto) {
      interval = setInterval(() => {
        setCount(prev => prev + step);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isAuto, step]);

  const textColor = count > 0 ? "green" : count < 0 ? "red" : "black";

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Counter App</h1>

      <p
        style={{
          fontSize: "50px",
          fontWeight: "bold",
          color: textColor,
        }}
      >
        {count}
      </p>

      {/* Step input */}
      <input
        type="number"
        value={step}
        onChange={(e) => setStep(Number(e.target.value))}
      />

      {/* Buttons */}
      <button onClick={handleIncrement}>+</button>

      <button 
        onClick={() => setCount(prev => prev - step)}
        disabled={count - step < 0}
      >
        -
      </button>

      <button onClick={() => setCount(0)}>Reset</button>

      <button onClick={handleUndo} disabled={history.length === 0}>
        Undo
      </button>

      <button onClick={() => setIsAuto(!isAuto)}>
        {isAuto ? "Stop Auto" : "Start Auto"}
      </button>
    </div>
  );
}

export default Counter;
