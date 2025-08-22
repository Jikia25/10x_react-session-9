export default function CounterControls({ count, setCount, disabled }) {
  return (
    <div >
      <button onClick={() => setCount(count + 1)} disabled={disabled}>
        +
      </button>
      <button onClick={() => setCount(count - 1)} disabled={disabled}>
        -
      </button>
      <button onClick={() => setCount(0)} disabled={disabled}>
        reset
      </button>
    </div>
  );
}
