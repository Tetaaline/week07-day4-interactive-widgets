import EventsDemo from "./components/EventsDemo.jsx"
import CounterWidget from "./components/CounterWidget.jsx"
import ToggleWidget from "./components/ToggleWidget.jsx"
import ProfileForm from "./components/ProfileForm.jsx"

function App() {
  return (
    <main className="mx-auto max-w-5xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">Interactive Widgets with useState</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <EventsDemo />
        <CounterWidget />
        <ToggleWidget />
        <ProfileForm />
      </div>
    </main>
  )
}

export default App
