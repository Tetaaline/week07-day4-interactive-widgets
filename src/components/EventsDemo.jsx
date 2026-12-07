import Card from "./Card.jsx"

function EventsDemo() {
  function handleClick() {
    alert("Button clicked!")
  }

  return (
    <Card title="Events demo">
      {/* onClick={handleClick} hands React the function to call later; handleClick() would run it during render */}
      <button type="button" onClick={handleClick} className="rounded bg-blue-600 px-4 py-2 text-white">
        Click me
      </button>
    </Card>
  )
}

export default EventsDemo
