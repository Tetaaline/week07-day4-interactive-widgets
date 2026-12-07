# Interactive Widgets with useState

Class session: Week 7, Day 4 (Thursday): State & Event Handling with useState

## What it does

One dashboard of small widgets that use only JSX, props and `useState`:

- **EventsDemo:** a button with a click handler
- **CounterWidget:** +1, −1, +3 and Reset. It never goes below 0.
- **ToggleWidget:** shows and hides a message
- **ProfileForm:** a controlled form (name, track, available) using one state object
- **TaskBoard:** add, complete and remove tasks, with an All / Active / Completed filter
- **TaskSummary:** total, completed and remaining tasks

## Notes

### `onClick={handler}` vs `onClick={handler()}`

`onClick={handler}` gives React the function so React can call it **later, when the button is clicked**. `onClick={handler()}` calls the function **immediately while the component renders**, and gives React whatever it returns (usually `undefined`). The alert would pop up on page load, and clicking would do nothing.

### Why `let count` can't update the UI

Changing a normal variable doesn't tell React anything, so the component never re-renders. The variable is also reset every time the function runs. `useState` keeps the value between renders, and calling `setCount` tells React to render again.

### Why three `setCount(count + 1)` calls only add 1

`count` is the value from the current render. Each of the three calls computes `0 + 1` and asks React to set the count to 1, so the result is 1. With the updater form `setCount((c) => c + 1)`, React passes each call the newest value (0 → 1 → 2 → 3), so it really adds 3.

### Who owns the task data

`App` owns the `tasks` state. It passes `tasks` down to `TaskBoard` and `TaskSummary`, and passes three callbacks to `TaskBoard`:

- `onAdd(text)`: App adds a new task with `[...current, newTask]` and an id from `crypto.randomUUID()`
- `onToggle(id)`: App uses `map` to make a copy with that task's `done` flipped
- `onRemove(id)`: App uses `filter` to make a copy without that task

`TaskBoard` never changes the tasks itself. It calls these callbacks, App updates the state, and both components re-render with the new list. `TaskSummary` and the filter work out their numbers and lists from `tasks` on every render instead of storing them.

## How to run

```bash
npm install
npm run dev
```

## Author

Teta Aline
