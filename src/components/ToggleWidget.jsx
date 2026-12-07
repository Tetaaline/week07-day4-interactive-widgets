import { useState } from "react"
import Card from "./Card.jsx"

function ToggleWidget() {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <Card title="Toggle">
      <button type="button" onClick={() => setIsVisible((v) => !v)} className="rounded bg-blue-600 px-4 py-2 text-white">
        {isVisible ? "Hide message" : "Show message"}
      </button>
      {isVisible && <p className="mt-3">Muraho! This message is controlled by boolean state.</p>}
    </Card>
  )
}

export default ToggleWidget
