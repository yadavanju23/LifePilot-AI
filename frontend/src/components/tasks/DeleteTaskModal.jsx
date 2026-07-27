import { useEffect } from "react";
import { deleteTask } from "../../services/taskService";
import "./CreateTaskModal.css";

export default function DeleteTaskModal({
  isOpen,
  onClose,
  task,
  onTaskDeleted,
  loading = false,
}) {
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

  const handleDelete = async () => {
    if (!task?.id) return;

    try {
      await deleteTask(task.id);
      onTaskDeleted?.();
      onClose?.();
    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  };

  return (
    <div className="task-modal" onClick={onClose}>
      <div className="task-modal__panel" onClick={(event) => event.stopPropagation()}>
        <div className="task-modal__header">
          <div>
            <p className="task-modal__eyebrow">Remove task</p>
            <h3 className="task-modal__title">Delete this task?</h3>
            <p className="task-modal__description">
              This will permanently remove <strong>{task?.title || "the selected task"}</strong> from your workspace.
            </p>
          </div>
          <button className="task-modal__close" onClick={onClose} type="button">
            ×
          </button>
        </div>

        <div className="task-form__actions task-form__actions--stack">
          <button className="task-form__button task-form__button--secondary" onClick={onClose} type="button">
            Cancel
          </button>
          <button className="task-form__button task-form__button--danger" onClick={handleDelete} type="button" disabled={loading}>
            {loading ? "Deleting..." : "Delete task"}
          </button>
        </div>
      </div>
    </div>
  );
}
