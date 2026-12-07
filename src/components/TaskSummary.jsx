import Card from "./Card.jsx"

function TaskSummary({ tasks }) {
  // Worked out from tasks on every render, so the numbers can never be out of date
  const total = tasks.length
  const completed = tasks.filter((task) => task.done).length
  const remaining = total - completed

  return (
    <Card title="Task summary">
      <dl className="grid grid-cols-3 gap-2 text-center">
        <div>
          <dt className="text-sm text-gray-500">Total</dt>
          <dd className="text-2xl font-bold">{total}</dd>
        </div>
        <div>
          <dt className="text-sm text-gray-500">Completed</dt>
          <dd className="text-2xl font-bold">{completed}</dd>
        </div>
        <div>
          <dt className="text-sm text-gray-500">Remaining</dt>
          <dd className="text-2xl font-bold">{remaining}</dd>
        </div>
      </dl>
    </Card>
  )
}

export default TaskSummary
