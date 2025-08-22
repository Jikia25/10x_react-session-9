import "./App.css";
import CounterControls from "./component/CounterControls/CounterControls";
import CounterDisplay from "./component/CounterDisplay/CounterDisplay";
import UncontrolledCounter from "./component/UncontrolledCounter/UncontrolledCounter";
import { useState } from "react";

function App() {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [disabled, setDisabled] = useState(false);

  return (
    <div className="counter-container">
      <h1>Shared Counter Controller </h1>
      <label>
        <input
          type="checkbox"
          checked={disabled}
          onChange={(e) => setDisabled(e.target.checked)}
        />
        disable buttons
      </label>

      <h2> counter 1 (controlled)</h2>
      <CounterDisplay count={count1} />
      <CounterControls
        count={count1}
        setCount={setCount1}
        disabled={disabled}
      />

      <h2>counter 2(controlled)</h2>
      <CounterDisplay count={count2} />
      <CounterControls
        count={count2}
        setCount={setCount2}
        disabled={disabled}
      />

      <h2>Counter 3 (Uncontrolled)</h2>

      <UncontrolledCounter />
    </div>
  );
}
export default App;
