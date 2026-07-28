import { useEffect } from "react";
import NoteForm from "./NoteForm";
import { createNote } from "../../services/noteService";
import "./NoteForm.css";

export default function CreateNoteModal({ isOpen, onClose, onNoteCreated, loading = false }) {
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
      await createNote(formValues);
      onNoteCreated?.();
      onClose?.();
    } catch (error) {
      console.error("Failed to create note:", error);
    }
  };

  return (
    <div className="note-modal" onClick={onClose}>
      <div className="note-modal__panel" onClick={(event) => event.stopPropagation()}>
        <div className="note-modal__header">
          <div>
            <p className="note-modal__eyebrow">New note</p>
            <h3 className="note-modal__title">Create a new note</h3>
            <p className="note-modal__description">Capture ideas, reminders, and important context in one place.</p>
          </div>
          <button className="note-modal__close" onClick={onClose} type="button">
            ×
          </button>
        </div>

        <NoteForm onSubmit={handleSubmit} onCancel={onClose} submitting={loading} />
      </div>
    </div>
  );
}
