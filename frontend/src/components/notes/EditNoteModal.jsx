import { useEffect } from "react";
import NoteForm from "./NoteForm";
import { updateNote } from "../../services/noteService";
import "./NoteForm.css";

export default function EditNoteModal({ isOpen, onClose, note, onNoteUpdated, loading = false }) {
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

  if (!isOpen || !note) return null;

  const handleSubmit = async (formValues) => {
    try {
      await updateNote(note.id, formValues);
      onNoteUpdated?.();
      onClose?.();
    } catch (error) {
      console.error("Failed to update note:", error);
    }
  };

  return (
    <div className="note-modal" onClick={onClose}>
      <div className="note-modal__panel" onClick={(event) => event.stopPropagation()}>
        <div className="note-modal__header">
          <div>
            <p className="note-modal__eyebrow">Update note</p>
            <h3 className="note-modal__title">Edit note details</h3>
            <p className="note-modal__description">Refine your ideas whenever they evolve.</p>
          </div>
          <button className="note-modal__close" onClick={onClose} type="button">
            ×
          </button>
        </div>

        <NoteForm initialValues={note} onSubmit={handleSubmit} onCancel={onClose} submitting={loading} />
      </div>
    </div>
  );
}
