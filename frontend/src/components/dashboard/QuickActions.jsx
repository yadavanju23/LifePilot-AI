import { FiPlus, FiMessageSquare, FiBookOpen, FiCalendar } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './QuickActions.css';

const actions = [
  { title: 'Create Task', description: 'Capture your next priority', icon: <FiPlus />, to: '/tasks' },
  { title: 'Create Note', description: 'Keep a fresh idea nearby', icon: <FiBookOpen />, to: '/notes' },
  { title: 'Open Calendar', description: 'Review deadlines and plans', icon: <FiCalendar />, to: '/calendar' },
  { title: 'Open AI Assistant', description: 'Get a plan in seconds', icon: <FiMessageSquare />, to: '/ai-assistant' },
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
          <Link className="quick-action-card" key={action.title} to={action.to}>
            <div className="quick-action-card__icon">{action.icon}</div>
            <div>
              <h4>{action.title}</h4>
              <p>{action.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
