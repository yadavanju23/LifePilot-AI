import axios from "../api/axios";

const API_URL = "/tasks";

const normalizePriority = (value) => {
  const priority = (value || "Medium").toLowerCase();
  if (priority === "high") return "High";
  if (priority === "low") return "Low";
  return "Medium";
};

const formatDateKey = (value) => {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString().split("T")[0];
};

export const getCalendarTasks = async () => {
  const response = await axios.get(API_URL);
  const tasks = Array.isArray(response.data) ? response.data : [];

  const byDate = tasks.reduce((accumulator, task) => {
    const dateKey = formatDateKey(task.due_date);
    if (!dateKey) return accumulator;

    const normalized = {
      ...task,
      priority: normalizePriority(task.priority),
      dueDateKey: dateKey,
    };

    if (!accumulator[dateKey]) {
      accumulator[dateKey] = [];
    }

    accumulator[dateKey].push(normalized);
    return accumulator;
  }, {});

  return {
    tasks,
    byDate,
  };
};
