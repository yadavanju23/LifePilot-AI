export default function DashboardSummary({ data }) {
  return (
    <div className="analytics-panel analytics-panel--summary">
      <div className="analytics-panel__header">
        <h3>Recent activity</h3>
        <span>Latest task momentum</span>
      </div>
      <ul className="analytics-summary">
        {data.tasks.slice(0, 5).map((task) => (
          <li key={task.id}>
            <strong>{task.title}</strong>
            <span>{task.status || "Pending"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
