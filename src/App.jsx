import { useState } from "react"
import EventsDemo from "./components/EventsDemo.jsx"
import CounterWidget from "./components/CounterWidget.jsx"
import ToggleWidget from "./components/ToggleWidget.jsx"
import ProfileForm from "./components/ProfileForm.jsx"
import TaskBoard from "./components/TaskBoard.jsx"
import TaskSummary from "./components/TaskSummary.jsx"

function App() {
  // Tasks live here so both TaskBoard and TaskSummary can use them
  const [tasks, setTasks] = useState([])

  function handleAdd(text) {
    setTasks((current) => [...current, { id: crypto.randomUUID(), text, done: false }])
  }

  function handleToggle(id) {
    setTasks((current) => current.map((task) => (task.id === id ? { ...task, done: !task.done } : task)))
  }

  function handleRemove(id) {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">Interactive Widgets with useState</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <EventsDemo />
        <CounterWidget />
        <ToggleWidget />
        <ProfileForm />
        <TaskBoard tasks={tasks} onAdd={handleAdd} onToggle={handleToggle} onRemove={handleRemove} />
        <TaskSummary tasks={tasks} />
      </div>
    </main>
  )
}

export default App
