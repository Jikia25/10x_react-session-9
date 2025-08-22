import { useState } from "react";

export default function UncontrolledCounter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>uncontrolled Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(0)}>reset</button>
    </div>
  );
}
