import { useEffect, useMemo, useState } from "react";
import MainLayout from "../components/layout/MainLayout";
import CreateTaskModal from "../components/tasks/CreateTaskModal";
import EditTaskModal from "../components/tasks/EditTaskModal";
import DeleteTaskModal from "../components/tasks/DeleteTaskModal";
import TaskFilter from "../components/tasks/TaskFilter";
import TaskSearch from "../components/tasks/TaskSearch";
import TaskStats from "../components/tasks/TaskStats";
import TaskTable from "../components/tasks/TaskTable";
import "../styles/page-shell.css";
import { getTasks } from "../services/taskService";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.error("Error loading tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTaskCreated = async () => {
    setSubmitting(true);
    try {
      await fetchTasks();
    } finally {
      setSubmitting(false);
    }
  };

  const handleTaskUpdated = async () => {
    setSubmitting(true);
    try {
      await fetchTasks();
    } finally {
      setSubmitting(false);
    }
  };

  const openEditModal = (task) => {
    setSelectedTask(task);
    setIsEditOpen(true);
  };

  const openDeleteModal = (task) => {
    setSelectedTask(task);
    setIsDeleteOpen(true);
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title?.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === "All" || task.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [tasks, search, statusFilter]);

  return (
    <MainLayout>
      <section className="page-shell">
        <div className="page-shell__header">
          <div>
            <p className="page-shell__eyebrow">Workspace</p>
            <h2>Tasks</h2>
          </div>

          <button className="page-shell__primary" onClick={() => setIsCreateOpen(true)} type="button">
            + Create Task
          </button>
        </div>

        <TaskStats tasks={tasks} />

        <div className="page-shell__toolbar">
          <TaskSearch value={search} onChange={setSearch} />
          <TaskFilter value={statusFilter} onChange={setStatusFilter} />
        </div>

        <TaskTable tasks={filteredTasks} loading={loading} onEdit={openEditModal} onDelete={openDeleteModal} />
      </section>

      <CreateTaskModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onTaskCreated={handleTaskCreated}
        loading={submitting}
      />

      <EditTaskModal
        isOpen={isEditOpen}
        onClose={() => {
          setIsEditOpen(false);
          setSelectedTask(null);
        }}
        task={selectedTask}
        onTaskUpdated={handleTaskUpdated}
        loading={submitting}
      />

      <DeleteTaskModal
        isOpen={isDeleteOpen}
        onClose={() => {
          setIsDeleteOpen(false);
          setSelectedTask(null);
        }}
        task={selectedTask}
        onTaskDeleted={handleTaskUpdated}
        loading={submitting}
      />
    </MainLayout>
  );
}