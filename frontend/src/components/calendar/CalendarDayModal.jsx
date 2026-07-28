export default function CalendarDayModal({ isOpen, onClose, task }) {
  if (!isOpen || !task) return null;

  return (
    <div className="calendar-modal" onClick={onClose}>
      <div className="calendar-modal__panel" onClick={(event) => event.stopPropagation()}>
        <div className="calendar-modal__header">
          <div>
            <p className="calendar-modal__eyebrow">Task details</p>
            <h3>{task.title}</h3>
          </div>
          <button className="calendar-modal__close" type="button" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="calendar-modal__body">
          <div className="calendar-modal__row">
            <span className="calendar-modal__label">Description</span>
            <p>{task.description || "No description provided."}</p>
          </div>
          <div className="calendar-modal__row">
            <span className="calendar-modal__label">Priority</span>
            <span className={`calendar-pill calendar-pill--${(task.priority || "Medium").toLowerCase()}`}>{task.priority || "Medium"}</span>
          </div>
          <div className="calendar-modal__row">
            <span className="calendar-modal__label">Status</span>
            <span>{task.status || "Pending"}</span>
          </div>
          <div className="calendar-modal__row">
            <span className="calendar-modal__label">Due Date</span>
            <span>{task.due_date ? new Date(task.due_date).toLocaleDateString() : "—"}</span>
          </div>
          <div className="calendar-modal__row">
            <span className="calendar-modal__label">Category</span>
            <span>{task.category || "General"}</span>
          </div>
          <div className="calendar-modal__row">
            <span className="calendar-modal__label">Assignee</span>
            <span>{task.assignee || "Unassigned"}</span>
          </div>
        </div>

        <div className="calendar-modal__actions">
          <button className="calendar-modal__button calendar-modal__button--secondary" type="button" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
