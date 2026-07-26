import { FiPlus, FiMessageSquare, FiBookOpen } from 'react-icons/fi';
import './QuickActions.css';

const actions = [
  { title: 'New Task', description: 'Capture your next priority', icon: <FiPlus /> },
  { title: 'Ask AI', description: 'Get a plan in seconds', icon: <FiMessageSquare /> },
  { title: 'Write Note', description: 'Capture a thought instantly', icon: <FiBookOpen /> },
];

export default function QuickActions() {
  return (
    <section className="quick-actions">
      <div className="section-heading">
        <h3>Quick Actions</h3>
        <span>Jump in</span>
      </div>
      <div className="quick-actions__list">
        {actions.map((action) => (
          <article className="quick-action-card" key={action.title}>
            <div className="quick-action-card__icon">{action.icon}</div>
            <div>
              <h4>{action.title}</h4>
              <p>{action.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
