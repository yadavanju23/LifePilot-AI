import "./TaskCard.css";

export default function TaskCard({ task, onEdit, onDelete }) {
  const priorityClass = `task-card__badge--${(task.priority || "medium").toLowerCase()}`;
  const statusClass = `task-card__badge--${(task.status || "pending").toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <article className="task-card">
      <div className="task-card__top">
        <div>
          <h4 className="task-card__title">{task.title}</h4>
          <p className="task-card__subtitle">{task.description || "No description provided."}</p>
        </div>
        <div className="task-card__badges">
          <span className={`task-card__badge ${priorityClass}`}>{task.priority || "Medium"}</span>
          <span className={`task-card__badge ${statusClass}`}>{task.status || "Pending"}</span>
        </div>
      </div>

      <div className="task-card__meta">
        <span>Assignee: {task.assignee || "Unassigned"}</span>
        <span>Category: {task.category || "General"}</span>
      </div>

      <div className="task-card__footer">
        <span className="task-card__due">Due {task.due_date ? new Date(task.due_date).toLocaleDateString() : "No date"}</span>
        <div className="task-card__actions">
          <button className="task-card__action task-card__action--edit" onClick={() => onEdit?.(task)} type="button">
            Edit
          </button>
          <button className="task-card__action task-card__action--delete" onClick={() => onDelete?.(task)} type="button">
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
