import { useEffect } from "react";
import TaskForm from "./TaskForm";
import { updateTask } from "../../services/taskService";
import "./EditTaskModal.css";

export default function EditTaskModal({ isOpen, onClose, task, onTaskUpdated, loading = false }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !task) return null;

  const handleSubmit = async (formValues) => {
    try {
      await updateTask(task.id, formValues);
      onTaskUpdated?.();
      onClose?.();
    } catch (error) {
      console.error("Failed to update task:", error);
    }
  };

  return (
    <div className="task-modal" onClick={onClose}>
      <div className="task-modal__panel" onClick={(event) => event.stopPropagation()}>
        <div className="task-modal__header">
          <div>
            <p className="task-modal__eyebrow">Update task</p>
            <h3 className="task-modal__title">Edit task details</h3>
            <p className="task-modal__description">Adjust priorities, timelines, and ownership in one place.</p>
          </div>
          <button className="task-modal__close" onClick={onClose} type="button">
            ×
          </button>
        </div>

        <TaskForm initialValues={task} onSubmit={handleSubmit} onCancel={onClose} submitting={loading} />
      </div>
    </div>
  );
}
