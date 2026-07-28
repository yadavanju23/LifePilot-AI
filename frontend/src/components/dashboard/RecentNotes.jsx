import { FiBookmark } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './RecentNotes.css';

export default function RecentNotes({ notes = [] }) {
  return (
    <section className="panel-card">
      <div className="section-heading">
        <h3>Recent Notes</h3>
        <Link className="text-btn" to="/notes">View all</Link>
      </div>
      <div className="note-list">
        {notes.length ? notes.map((note) => (
          <article key={note.id} className="note-card">
            <div className="note-card__top">
              <span className="note-tag">{note.category || 'General'}</span>
              <FiBookmark />
            </div>
            <h4>{note.title}</h4>
            <p>{note.content ? note.content.slice(0, 90) : 'No content yet.'}</p>
          </article>
        )) : <div className="note-card"><p>No notes yet.</p></div>}
      </div>
    </section>
  );
}
