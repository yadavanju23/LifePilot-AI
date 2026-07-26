import { FiCheckCircle, FiClock, FiFileText, FiZap } from 'react-icons/fi';
import './StatsCards.css';

const stats = [
  { label: 'Completed', value: '24', detail: 'This week', icon: <FiCheckCircle /> },
  { label: 'In Progress', value: '8', detail: 'Active now', icon: <FiClock /> },
  { label: 'Notes', value: '31', detail: 'Saved ideas', icon: <FiFileText /> },
  { label: 'Focus Score', value: '92%', detail: 'Steady trend', icon: <FiZap /> },
];

export default function StatsCards() {
  return (
    <section className="stats-grid">
      {stats.map((stat) => (
        <article key={stat.label} className="stat-card">
          <div className="stat-card__icon">{stat.icon}</div>
          <div>
            <p className="stat-card__value">{stat.value}</p>
            <p className="stat-card__label">{stat.label}</p>
            <span>{stat.detail}</span>
          </div>
        </article>
      ))}
    </section>
  );
}
