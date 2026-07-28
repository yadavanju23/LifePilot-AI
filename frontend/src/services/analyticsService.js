import axios from "../api/axios";

const TASKS_URL = "/tasks";
const NOTES_URL = "/notes";

const normalizePriority = (value) => {
  const priority = (value || "Medium").toLowerCase();
  if (priority === "high") return "High";
  if (priority === "low") return "Low";
  return "Medium";
};

const getDateKey = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString().split("T")[0];
};

export const getAnalyticsData = async () => {
  const [tasksResponse, notesResponse] = await Promise.all([
    axios.get(TASKS_URL),
    axios.get(NOTES_URL),
  ]);

  const tasks = Array.isArray(tasksResponse.data) ? tasksResponse.data : [];
  const notes = Array.isArray(notesResponse.data) ? notesResponse.data : [];

  const completedTasks = tasks.filter((task) => (task.status || "").toLowerCase() === "done");
  const pendingTasks = tasks.filter((task) => (task.status || "").toLowerCase() !== "done");
  const highPriority = tasks.filter((task) => normalizePriority(task.priority) === "High");
  const mediumPriority = tasks.filter((task) => normalizePriority(task.priority) === "Medium");
  const lowPriority = tasks.filter((task) => normalizePriority(task.priority) === "Low");

  const now = new Date();
  const thisWeekTasks = tasks.filter((task) => {
    const dueDate = task.due_date ? new Date(task.due_date) : null;
    if (!dueDate) return false;
    const diff = dueDate.getTime() - now.getTime();
    return diff >= 0 && diff <= 7 * 24 * 60 * 60 * 1000;
  });

  const weeklyActivity = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(now);
    day.setDate(now.getDate() - (6 - index));
    const label = day.toLocaleDateString("en", { weekday: "short" });
    const count = tasks.filter((task) => {
      const taskDate = getDateKey(task.created_at || task.due_date);
      return taskDate === day.toISOString().split("T")[0];
    }).length;

    return { label, count };
  });

  const categoryCounts = tasks.reduce((accumulator, task) => {
    const category = task.category || "General";
    accumulator[category] = (accumulator[category] || 0) + 1;
    return accumulator;
  }, {});

  const priorityCounts = {
    High: highPriority.length,
    Medium: mediumPriority.length,
    Low: lowPriority.length,
  };

  const completionRate = tasks.length ? Math.round((completedTasks.length / tasks.length) * 100) : 0;

  return {
    tasks,
    notes,
    completedTasks,
    pendingTasks,
    highPriority,
    mediumPriority,
    lowPriority,
    thisWeekTasks,
    weeklyActivity,
    categoryCounts,
    priorityCounts,
    completionRate,
  };
};
