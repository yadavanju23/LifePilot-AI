import MainLayout from '../components/layout/MainLayout';
import '../styles/page-shell.css';

export default function Profile() {
  return (
    <MainLayout>
      <section className="page-shell">
        <div className="page-shell__header">
          <div>
            <p className="page-shell__eyebrow">Account</p>
            <h2>Profile</h2>
          </div>
        </div>

        <div className="profile-card">
          <div className="profile-card__avatar">AS</div>
          <div>
            <h3>Alicia Stone</h3>
            <p>alicia@lifepilot.ai</p>
          </div>
        </div>

        <div className="stats-grid">
          <article className="panel-card">
            <h3>Tasks Completed</h3>
            <p className="metric">24</p>
          </article>
          <article className="panel-card">
            <h3>Notes Saved</h3>
            <p className="metric">31</p>
          </article>
          <article className="panel-card">
            <h3>Streak</h3>
            <p className="metric">12 days</p>
          </article>
        </div>
      </section>
    </MainLayout>
  );
}
