export default function CalendarSidebar({ selectedDate, tasks }) {
  const upcomingTasks = [...tasks].sort((left, right) => new Date(left.due_date) - new Date(right.due_date)).slice(0, 5);

  return (
    <aside className="calendar-sidebar">
      <div className="calendar-sidebar__card">
        <p className="calendar-sidebar__eyebrow">Selected date</p>
        <h3>{selectedDate ? selectedDate.toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" }) : "Choose a date"}</h3>
      </div>

      <div className="calendar-sidebar__card">
        <div className="calendar-sidebar__head">
          <h4>Upcoming tasks</h4>
          <span>{upcomingTasks.length}</span>
        </div>
        <div className="calendar-sidebar__list">
          {upcomingTasks.length ? (
            upcomingTasks.map((task) => (
              <div key={task.id} className="calendar-sidebar__item">
                <strong>{task.title}</strong>
                <span>{task.due_date ? new Date(task.due_date).toLocaleDateString() : "—"}</span>
              </div>
            ))
          ) : (
            <p className="calendar-sidebar__empty">No tasks scheduled yet.</p>
          )}
        </div>
      </div>
    </aside>
  );
}
