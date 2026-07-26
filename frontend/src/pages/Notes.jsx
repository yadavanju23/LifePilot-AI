import MainLayout from '../components/layout/MainLayout';
import '../styles/page-shell.css';

const notes = [
  { title: 'Launch ideas', category: 'Strategy', favorite: true },
  { title: 'Client call notes', category: 'Work', favorite: false },
  { title: 'Weekend plans', category: 'Personal', favorite: true },
  { title: 'Design inspiration', category: 'Creative', favorite: false },
];

export default function Notes() {
  return (
    <MainLayout>
      <section className="page-shell">
        <div className="page-shell__header">
          <div>
            <p className="page-shell__eyebrow">Knowledge</p>
            <h2>Notes</h2>
          </div>
          <button className="page-shell__primary">+ New Note</button>
        </div>

        <div className="page-shell__toolbar">
          <input type="text" placeholder="Search notes" />
          <select>
            <option>All Categories</option>
            <option>Strategy</option>
            <option>Work</option>
            <option>Personal</option>
          </select>
        </div>

        <div className="note-grid">
          {notes.map((note) => (
            <article key={note.title} className="note-card-large">
              <div className="note-card-large__top">
                <span className="note-pill">{note.category}</span>
                {note.favorite ? <span className="favorite-dot">★</span> : null}
              </div>
              <h3>{note.title}</h3>
              <p>Thoughtfully organized and ready for future inspiration.
              </p>
            </article>
          ))}
        </div>
      </section>
    </MainLayout>
  );
}
