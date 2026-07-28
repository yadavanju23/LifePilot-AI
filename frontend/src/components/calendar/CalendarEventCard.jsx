export default function CalendarEventCard({ task, onClick }) {
  const priorityClass = (task.priority || "Medium").toLowerCase();

  return (
    <button type="button" className={`calendar-event-card calendar-event-card--${priorityClass}`} onClick={onClick}>
      <span className="calendar-event-card__title">{task.title}</span>
      <span className="calendar-event-card__meta">{task.assignee || "Unassigned"}</span>
    </button>
  );
}
