export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <article className="note-card-large">
      <div className="note-card-large__top">
        <span className="note-pill">{note.category || "General"}</span>
        <span className="favorite-dot">✎</span>
      </div>
      <h3>{note.title}</h3>
      <p>{note.content || "No content available yet."}</p>
      <div className="note-card-large__actions">
        <button className="task-table__button task-table__button--edit" type="button" onClick={() => onEdit?.(note)}>
          Edit
        </button>
        <button className="task-table__button task-table__button--delete" type="button" onClick={() => onDelete?.(note)}>
          Delete
        </button>
      </div>
    </article>
  );
}
