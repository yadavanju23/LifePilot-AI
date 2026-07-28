export default function TaskCompletionChart({ data }) {
  const total = data.tasks.length || 1;
  const completed = data.completedTasks.length;
  const pending = total - completed;

  return (
    <div className="analytics-panel">
      <div className="analytics-panel__header">
        <h3>Task completion</h3>
        <span>{data.completionRate}% complete</span>
      </div>
      <div className="analytics-bars">
        <div className="analytics-bars__item">
          <div className="analytics-bars__track">
            <div className="analytics-bars__fill analytics-bars__fill--success" style={{ height: `${(completed / total) * 100}%` }} />
          </div>
          <span>Completed</span>
        </div>
        <div className="analytics-bars__item">
          <div className="analytics-bars__track">
            <div className="analytics-bars__fill analytics-bars__fill--warning" style={{ height: `${(pending / total) * 100}%` }} />
          </div>
          <span>Pending</span>
        </div>
      </div>
    </div>
  );
}
