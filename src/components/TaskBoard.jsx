import { useState } from "react"
import Card from "./Card.jsx"

function TaskBoard() {
  const [tasks, setTasks] = useState([])
  const [text, setText] = useState("")

  function handleSubmit(event) {
    event.preventDefault()
    if (text.trim() === "") return
    setTasks((current) => [...current, { id: crypto.randomUUID(), text: text.trim(), done: false }])
    setText("")
  }

  function toggleTask(id) {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, done: !task.done } : task)))
  }

  function removeTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  return (
    <Card title="Task board">
      <form onSubmit={handleSubmit} className="mb-3 flex gap-2">
        <label htmlFor="new-task" className="sr-only">
          New task
        </label>
        <input
          id="new-task"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="New task"
          className="flex-1 rounded border p-2"
        />
        <button type="submit" className="rounded bg-blue-600 px-4 text-white">
          Add
        </button>
      </form>

      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks yet</p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((task) => (
            <li key={task.id} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
                aria-label={`Mark "${task.text}" as done`}
              />
              <span className={task.done ? "flex-1 text-gray-400 line-through" : "flex-1"}>{task.text}</span>
              <button type="button" onClick={() => removeTask(task.id)} className="text-sm text-red-600">
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

export default TaskBoard
