import { useEffect, useState } from "react";
import "./NoteForm.css";

const initialForm = {
  title: "",
  content: "",
  category: "",
};

export default function NoteForm({ initialValues, onSubmit, onCancel, submitting = false }) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (initialValues) {
      setForm({
        title: initialValues.title || "",
        content: initialValues.content || "",
        category: initialValues.category || "",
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
    <form className="note-form" onSubmit={handleSubmit}>
      <div className="note-form__field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          className="note-form__input"
          value={form.title}
          onChange={handleChange}
          placeholder="Weekly reflection"
          required
        />
      </div>

      <div className="note-form__field">
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          className="note-form__textarea"
          value={form.content}
          onChange={handleChange}
          placeholder="Capture the ideas, decisions, and next steps"
          required
        />
      </div>

      <div className="note-form__field">
        <label htmlFor="category">Category</label>
        <input
          id="category"
          name="category"
          className="note-form__input"
          value={form.category}
          onChange={handleChange}
          placeholder="Personal"
        />
      </div>

      <div className="note-form__actions">
        <button className="note-form__button note-form__button--secondary" type="button" onClick={onCancel}>
          Cancel
        </button>
        <button className="note-form__button note-form__button--primary" type="submit" disabled={submitting}>
          {submitting ? "Saving..." : "Save note"}
        </button>
      </div>
    </form>
  );
}
