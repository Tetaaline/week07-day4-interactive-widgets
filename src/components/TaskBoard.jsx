import { useState } from "react"
import Card from "./Card.jsx"

function TaskBoard({ tasks, onAdd, onToggle, onRemove }) {
  const [text, setText] = useState("")
  const [filter, setFilter] = useState("all")

  // Worked out from tasks, not stored, so it always matches the real list
  const visibleTasks = tasks.filter((task) => {
    if (filter === "active") return !task.done
    if (filter === "completed") return task.done
    return true
  })

  function handleSubmit(event) {
    event.preventDefault()
    if (text.trim() === "") return
    onAdd(text.trim())
    setText("")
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

      <div className="mb-3 flex gap-2 text-sm">
        {["all", "active", "completed"].map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setFilter(name)}
            aria-pressed={filter === name}
            className={`rounded px-3 py-1 capitalize ${filter === name ? "bg-blue-600 text-white" : "bg-gray-200"}`}
          >
            {name}
          </button>
        ))}
      </div>

      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks yet</p>
      ) : visibleTasks.length === 0 ? (
        <p className="text-gray-500">No {filter} tasks</p>
      ) : (
        <ul className="space-y-2">
          {visibleTasks.map((task) => (
            <li key={task.id} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => onToggle(task.id)}
                aria-label={`Mark "${task.text}" as done`}
              />
              <span className={task.done ? "flex-1 text-gray-400 line-through" : "flex-1"}>{task.text}</span>
              <button type="button" onClick={() => onRemove(task.id)} className="text-sm text-red-600">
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
