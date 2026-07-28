import NoteCard from "./NoteCard";

export default function NoteTable({ notes, onEdit, onDelete, loading }) {
  if (loading) {
    return <div className="task-table__empty">Loading notes...</div>;
  }

  if (!notes?.length) {
    return <div className="task-table__empty">No notes found for this view.</div>;
  }

  return (
    <div className="note-grid">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
