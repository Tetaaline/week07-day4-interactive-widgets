import { useState } from "react"
import Card from "./Card.jsx"

function ProfileForm() {
  const [form, setForm] = useState({ name: "", track: "frontend", available: false })
  const [message, setMessage] = useState("")

  // One handler for every field: the input's name tells us which key to update
  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (form.name.trim() === "") {
      setMessage("Please enter your name.")
      return
    }
    setMessage(`Saved: ${form.name}, ${form.track} track, ${form.available ? "available" : "not available"}.`)
  }

  return (
    <Card title="Profile form">
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" value={form.name} onChange={handleChange} className="rounded border p-2" />

        <label htmlFor="track">Track</label>
        <select id="track" name="track" value={form.track} onChange={handleChange} className="rounded border p-2">
          <option value="frontend">Frontend</option>
          <option value="backend">Backend</option>
          <option value="fullstack">Full-stack</option>
        </select>

        <label className="flex items-center gap-2">
          <input type="checkbox" name="available" checked={form.available} onChange={handleChange} />
          Available for projects
        </label>

        <button type="submit" className="rounded bg-blue-600 p-2 text-white">
          Submit
        </button>
      </form>
      {message && <p className="mt-3 text-sm">{message}</p>}
    </Card>
  )
}

export default ProfileForm
