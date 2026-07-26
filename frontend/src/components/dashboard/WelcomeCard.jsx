import { FiZap } from 'react-icons/fi';
import Button from '../common/Button';
import './WelcomeCard.css';

export default function WelcomeCard() {
  return (
    <section className="welcome-card">
      <div>
        <p className="welcome-card__eyebrow">Good morning</p>
        <h2>Let’s make today feel lighter and more intentional.</h2>
        <p className="welcome-card__text">
          You have 3 priority tasks, 2 fresh notes, and a calm plan for the day ahead.
        </p>
        <div className="welcome-card__actions">
          <Button>Review Agenda</Button>
          <Button variant="secondary">Open AI Assistant</Button>
        </div>
      </div>
      <div className="welcome-card__badge">
        <FiZap />
        <span>Focus Mode</span>
      </div>
    </section>
  );
}
