import { FiZap } from 'react-icons/fi';
import Button from '../common/Button';
import './WelcomeCard.css';

export default function WelcomeCard({ data, productivity }) {
  const currentHour = new Date().getHours();
  let greeting = 'Good evening';
  if (currentHour < 12) greeting = 'Good morning';
  else if (currentHour < 18) greeting = 'Good afternoon';

  const today = new Date().toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <section className="welcome-card">
      <div>
        <p className="welcome-card__eyebrow">{greeting}</p>
        <h2>{data?.tasks?.length ? 'Your momentum is building with real progress today.' : 'Your workspace is ready for the next step.'}</h2>
        <p className="welcome-card__text">
          {data?.tasks?.length ? `${data.tasks.length} tasks and ${data.notes.length} notes are currently available in your workspace.` : 'Start by creating your first task or note.'}
        </p>
        <div className="welcome-card__actions">
          <Button>Review Agenda</Button>
          <Button variant="secondary">Open AI Assistant</Button>
        </div>
      </div>
      <div className="welcome-card__badge">
        <FiZap />
        <span>{today}</span>
        <small>{productivity}% productivity</small>
      </div>
    </section>
  );
}
