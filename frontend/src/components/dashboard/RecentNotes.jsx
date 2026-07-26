import { FiStar, FiBookmark } from 'react-icons/fi';
import './RecentNotes.css';

const notes = [
  { title: 'Product vision', tag: 'Strategy', favorite: true },
  { title: 'Client follow-up ideas', tag: 'Inbox', favorite: false },
  { title: 'Morning reflection', tag: 'Personal', favorite: true },
];

export default function RecentNotes() {
  return (
    <section className="panel-card">
      <div className="section-heading">
        <h3>Recent Notes</h3>
        <span>Saved this week</span>
      </div>
      <div className="note-list">
        {notes.map((note) => (
          <article key={note.title} className="note-card">
            <div className="note-card__top">
              <span className="note-tag">{note.tag}</span>
              {note.favorite ? <FiStar className="note-favorite" /> : <FiBookmark />}
            </div>
            <h4>{note.title}</h4>
            <p>Captured with clarity and ready to revisit when needed.</p>
          </article>
        ))}
      </div>
    </section>
  );
}
