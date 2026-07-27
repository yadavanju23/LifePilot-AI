import { useEffect } from "react";
import TaskForm from "./TaskForm";
import { createTask } from "../../services/taskService";
import "./CreateTaskModal.css";

export default function CreateTaskModal({ isOpen, onClose, onTaskCreated, loading = false }) {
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

  if (!isOpen) return null;

  const handleSubmit = async (formValues) => {
    try {
      await createTask(formValues);
      onTaskCreated?.();
      onClose?.();
    } catch (error) {
      console.error("Failed to create task:", error);
    }
  };

  return (
    <div className="task-modal" onClick={onClose}>
      <div className="task-modal__panel" onClick={(event) => event.stopPropagation()}>
        <div className="task-modal__header">
          <div>
            <p className="task-modal__eyebrow">New task</p>
            <h3 className="task-modal__title">Create a new task</h3>
            <p className="task-modal__description">Capture the details and keep your work moving.</p>
          </div>
          <button className="task-modal__close" onClick={onClose} type="button">
            ×
          </button>
        </div>

        <TaskForm onSubmit={handleSubmit} onCancel={onClose} submitting={loading} />
      </div>
    </div>
  );
}
