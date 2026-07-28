import { useEffect } from "react";
import { deleteNote } from "../../services/noteService";
import "./NoteForm.css";

export default function DeleteNoteModal({ isOpen, onClose, note, onNoteDeleted, loading = false }) {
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
    if (!note?.id) return;

    try {
      await deleteNote(note.id);
      onNoteDeleted?.();
      onClose?.();
    } catch (error) {
      console.error("Failed to delete note:", error);
    }
  };

  return (
    <div className="note-modal" onClick={onClose}>
      <div className="note-modal__panel" onClick={(event) => event.stopPropagation()}>
        <div className="note-modal__header">
          <div>
            <p className="note-modal__eyebrow">Remove note</p>
            <h3 className="note-modal__title">Delete this note?</h3>
            <p className="note-modal__description">
              This will permanently remove <strong>{note?.title || "the selected note"}</strong> from your workspace.
            </p>
          </div>
          <button className="note-modal__close" onClick={onClose} type="button">
            ×
          </button>
        </div>

        <div className="note-form__actions note-form__actions--stack">
          <button className="note-form__button note-form__button--secondary" onClick={onClose} type="button">
            Cancel
          </button>
          <button className="note-form__button note-form__button--danger" onClick={handleDelete} type="button" disabled={loading}>
            {loading ? "Deleting..." : "Delete note"}
          </button>
        </div>
      </div>
    </div>
  );
}
