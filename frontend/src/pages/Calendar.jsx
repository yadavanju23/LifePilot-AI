import { useEffect, useMemo, useState } from "react";
import MainLayout from "../components/layout/MainLayout";
import CalendarDayModal from "../components/calendar/CalendarDayModal";
import CalendarGrid from "../components/calendar/CalendarGrid";
import CalendarHeader from "../components/calendar/CalendarHeader";
import CalendarSidebar from "../components/calendar/CalendarSidebar";
import "../styles/page-shell.css";
import "../styles/calendar-analytics.css";
import { getCalendarTasks } from "../services/calendarService";

export default function Calendar() {
  const [tasks, setTasks] = useState([]);
  const [tasksByDate, setTasksByDate] = useState({});
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTask, setSelectedTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await getCalendarTasks();
        setTasks(data.tasks);
        setTasksByDate(data.byDate);
      } catch (error) {
        console.error("Error loading calendar tasks:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const selectedDateTasks = useMemo(() => {
    const key = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, "0")}-${String(selectedDate.getDate()).padStart(2, "0")}`;
    return tasksByDate[key] || [];
  }, [selectedDate, tasksByDate]);

  const handleSelectTask = (task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  return (
    <MainLayout>
      <section className="page-shell">
        <div className="page-shell__header">
          <div>
            <p className="page-shell__eyebrow">Planning</p>
            <h2>Calendar</h2>
          </div>
        </div>

        <div className="calendar-shell">
          <div className="calendar-card">
            <CalendarHeader
              currentMonth={currentMonth}
              onPrevMonth={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))}
              onNextMonth={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))}
              onToday={() => {
                const today = new Date();
                setCurrentMonth(new Date(today.getFullYear(), today.getMonth(), 1));
                setSelectedDate(today);
              }}
            />

            {loading ? (
              <div className="calendar-sidebar__empty">Loading tasks...</div>
            ) : (
              <CalendarGrid
                currentMonth={currentMonth}
                selectedDate={selectedDate}
                tasksByDate={tasksByDate}
                onSelectDate={setSelectedDate}
                onSelectTask={handleSelectTask}
              />
            )}
          </div>

          <CalendarSidebar selectedDate={selectedDate} tasks={selectedDateTasks} />
        </div>
      </section>

      <CalendarDayModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} task={selectedTask} />
    </MainLayout>
  );
}
