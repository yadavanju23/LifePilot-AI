import CalendarEventCard from "./CalendarEventCard";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CalendarGrid({ currentMonth, selectedDate, tasksByDate, onSelectDate, onSelectTask }) {
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const startDay = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  const days = [];
  const prevMonthDays = new Date(year, month, 0).getDate();

  for (let index = startDay - 1; index >= 0; index -= 1) {
    days.push({ date: new Date(year, month - 1, prevMonthDays - index), isCurrentMonth: false });
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    days.push({ date: new Date(year, month, day), isCurrentMonth: true });
  }

  while (days.length % 7 !== 0) {
    const nextDay = days.length - daysInMonth - startDay + 1;
    days.push({ date: new Date(year, month + 1, nextDay), isCurrentMonth: false });
  }

  const today = new Date();
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  return (
    <div className="calendar-grid">
      {weekdays.map((day) => (
        <div key={day} className="calendar-grid__weekday">
          {day}
        </div>
      ))}

      {days.map((dayInfo) => {
        const dayDate = dayInfo.date;
        const key = `${dayDate.getFullYear()}-${String(dayDate.getMonth() + 1).padStart(2, "0")}-${String(dayDate.getDate()).padStart(2, "0")}`;
        const dayTasks = tasksByDate[key] || [];
        const isToday = key === todayKey;
        const isSelected = selectedDate && selectedDate.toDateString() === dayDate.toDateString();

        return (
          <button
            key={key}
            type="button"
            className={`calendar-day ${dayInfo.isCurrentMonth ? "" : "calendar-day--muted"} ${isToday ? "calendar-day--today" : ""} ${isSelected ? "calendar-day--selected" : ""}`}
            onClick={() => onSelectDate(dayDate)}
          >
            <div className="calendar-day__header">
              <span>{dayDate.getDate()}</span>
              {dayTasks.length ? <span className="calendar-day__badge">{dayTasks.length}</span> : null}
            </div>

            <div className="calendar-day__events">
              {dayTasks.slice(0, 3).map((task) => (
                <CalendarEventCard key={task.id} task={task} onClick={(event) => {
                  event.stopPropagation();
                  onSelectTask(task);
                }} />
              ))}
            </div>
          </button>
        );
      })}
    </div>
  );
}
