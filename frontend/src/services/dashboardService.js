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
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString().split("T")[0];
};

export const getDashboardData = async () => {
  const [tasksResponse, notesResponse] = await Promise.all([
    axios.get(TASKS_URL),
    axios.get(NOTES_URL),
  ]);

  const tasks = Array.isArray(tasksResponse.data) ? tasksResponse.data : [];
  const notes = Array.isArray(notesResponse.data) ? notesResponse.data : [];

  const completedTasks = tasks.filter((task) => (task.status || "").toLowerCase() === "done");
  const pendingTasks = tasks.filter((task) => (task.status || "").toLowerCase() !== "done");
  const highPriorityTasks = tasks.filter((task) => normalizePriority(task.priority) === "High");
  const overdueTasks = tasks.filter((task) => {
    if (!task.due_date) return false;
    const dueDate = new Date(task.due_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today && (task.status || "").toLowerCase() !== "done";
  });
  const todayTasks = tasks.filter((task) => {
    if (!task.due_date) return false;
    const dueDate = new Date(task.due_date);
    const today = new Date();
    return (
      dueDate.getFullYear() === today.getFullYear() &&
      dueDate.getMonth() === today.getMonth() &&
      dueDate.getDate() === today.getDate()
    );
  });

  const completionPercentage = tasks.length ? Math.round((completedTasks.length / tasks.length) * 100) : 0;

  const categoryCounts = tasks.reduce((accumulator, task) => {
    const category = task.category || "General";
    accumulator[category] = (accumulator[category] || 0) + 1;
    return accumulator;
  }, {});

  const weeklyActivity = Array.from({ length: 7 }, (_, index) => {
    const day = new Date();
    day.setDate(day.getDate() - (6 - index));
    const key = getDateKey(day.toISOString());
    const count = tasks.filter((task) => getDateKey(task.created_at || task.due_date) === key).length;
    return { label: day.toLocaleDateString("en", { weekday: "short" }), count };
  });

  const monthlyProductivity = Array.from({ length: 6 }, (_, index) => {
    const month = new Date();
    month.setMonth(month.getMonth() - (5 - index));
    const label = month.toLocaleDateString("en", { month: "short" });
    const count = tasks.filter((task) => {
      const createdAt = task.created_at || task.due_date;
      if (!createdAt) return false;
      const createdDate = new Date(createdAt);
      return createdDate.getMonth() === month.getMonth() && createdDate.getFullYear() === month.getFullYear();
    }).length;
    return { label, count };
  });

  return {
    tasks,
    notes,
    completedTasks,
    pendingTasks,
    highPriorityTasks,
    overdueTasks,
    todayTasks,
    completionPercentage,
    categoryCounts,
    weeklyActivity,
    monthlyProductivity,
  };
};

export const getRecentTasks = async () => {
  const response = await axios.get(TASKS_URL);
  const tasks = Array.isArray(response.data) ? response.data : [];
  return tasks.slice(0, 5);
};

export const getRecentNotes = async () => {
  const response = await axios.get(NOTES_URL);
  const notes = Array.isArray(response.data) ? response.data : [];
  return notes.slice(0, 5);
};

export const calculateAnalytics = (data) => {
  const totalTasks = data.tasks.length;
  const completedTasks = data.completedTasks.length;
  const completionPercentage = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;
  let message = "Needs attention";

  if (completionPercentage >= 80) {
    message = "Excellent";
  } else if (completionPercentage >= 50) {
    message = "Good";
  }

  return {
    completionPercentage,
    message,
  };
};
