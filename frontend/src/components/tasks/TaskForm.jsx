import { useEffect, useState } from "react";
import "./TaskForm.css";

const initialForm = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending",
  due_date: "",
  category: "",
  assignee: "",
};

export default function TaskForm({ initialValues, onSubmit, onCancel, submitting = false }) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (initialValues) {
      setForm({
        title: initialValues.title || "",
        description: initialValues.description || "",
        priority: initialValues.priority || "Medium",
        status: initialValues.status || "Pending",
        due_date: initialValues.due_date || initialValues.dueDate || "",
        category: initialValues.category || "",
        assignee: initialValues.assignee || "",
      });
    } else {
      setForm(initialForm);
    }
  }, [initialValues]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.(form);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-form__grid">
        <div className="task-form__field task-form__field--full">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            className="task-form__input"
            value={form.title}
            onChange={handleChange}
            placeholder="Design onboarding flow"
            required
          />
        </div>

        <div className="task-form__field task-form__field--full">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            className="task-form__textarea"
            value={form.description}
            onChange={handleChange}
            placeholder="Capture the key details for this task"
          />
        </div>

        <div className="task-form__field">
          <label htmlFor="priority">Priority</label>
          <select id="priority" name="priority" className="task-form__select" value={form.priority} onChange={handleChange}>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        <div className="task-form__field">
          <label htmlFor="status">Status</label>
          <select id="status" name="status" className="task-form__select" value={form.status} onChange={handleChange}>
            <option value="Pending">Pending</option>
            <option value="In Review">In Review</option>
            <option value="Done">Done</option>
          </select>
        </div>

        <div className="task-form__field">
          <label htmlFor="due_date">Due Date</label>
          <input
            id="due_date"
            name="due_date"
            type="date"
            className="task-form__input"
            value={form.due_date}
            onChange={handleChange}
          />
        </div>

        <div className="task-form__field">
          <label htmlFor="category">Category</label>
          <input
            id="category"
            name="category"
            className="task-form__input"
            value={form.category}
            onChange={handleChange}
            placeholder="Product"
          />
        </div>

        <div className="task-form__field task-form__field--full">
          <label htmlFor="assignee">Assignee</label>
          <input
            id="assignee"
            name="assignee"
            className="task-form__input"
            value={form.assignee}
            onChange={handleChange}
            placeholder="Alex Morgan"
            required
          />
        </div>
      </div>

      <div className="task-form__actions">
        <button className="task-form__button task-form__button--secondary" type="button" onClick={onCancel}>
          Cancel
        </button>
        <button className="task-form__button task-form__button--primary" type="submit" disabled={submitting}>
          {submitting ? "Saving..." : "Save task"}
        </button>
      </div>
    </form>
  );
}
