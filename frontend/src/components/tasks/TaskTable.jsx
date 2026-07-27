import TaskCard from "./TaskCard";
import "./TaskTable.css";

export default function TaskTable({ tasks, onEdit, onDelete, loading }) {
  if (loading) {
    return <div className="task-table__empty">Loading tasks...</div>;
  }

  if (!tasks?.length) {
    return <div className="task-table__empty">No tasks found for this view.</div>;
  }

  return (
    <div className="task-table">
      <div className="task-table__desktop">
        <table>
          <thead>
            <tr>
              <th>Task</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Due date</th>
              <th>Assignee</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task.id}>
                <td>
                  <div className="task-table__title">{task.title}</div>
                  <div className="task-table__subtitle">{task.description || "No description provided"}</div>
                </td>
                <td>
                  <span className={`task-badge task-badge--${(task.priority || "medium").toLowerCase()}`}>
                    {task.priority || "Medium"}
                  </span>
                </td>
                <td>
                  <span className={`task-badge task-badge--${(task.status || "pending").toLowerCase().replace(/\s+/g, "-")}`}>
                    {task.status || "Pending"}
                  </span>
                </td>
                <td className="task-table__meta">{task.due_date ? new Date(task.due_date).toLocaleDateString() : "—"}</td>
                <td className="task-table__meta">{task.assignee || "Unassigned"}</td>
                <td>
                  <div className="task-table__actions">
                    <button className="task-table__button task-table__button--edit" type="button" onClick={() => onEdit?.(task)}>
                      Edit
                    </button>
                    <button className="task-table__button task-table__button--delete" type="button" onClick={() => onDelete?.(task)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="task-table__mobile">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}
