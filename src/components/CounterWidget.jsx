import { useState } from "react"
import Card from "./Card.jsx"

function CounterWidget() {
  const [count, setCount] = useState(0)

  function addThree() {
    // Each updater gets the newest count, so this really adds 3
    setCount((c) => c + 1)
    setCount((c) => c + 1)
    setCount((c) => c + 1)
  }

  return (
    <Card title="Counter">
      <p className="mb-3 text-4xl font-bold">{count}</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setCount((c) => c + 1)} className="rounded bg-blue-600 px-3 py-1 text-white">
          +1
        </button>
        <button type="button" onClick={() => setCount((c) => Math.max(0, c - 1))} className="rounded bg-blue-600 px-3 py-1 text-white">
          −1
        </button>
        <button type="button" onClick={addThree} className="rounded bg-blue-600 px-3 py-1 text-white">
          +3
        </button>
        <button type="button" onClick={() => setCount(0)} className="rounded bg-gray-200 px-3 py-1">
          Reset
        </button>
      </div>
    </Card>
  )
}

export default CounterWidget
