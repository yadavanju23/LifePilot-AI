import { FiCheckCircle, FiClock, FiFileText, FiAlertTriangle, FiTarget } from 'react-icons/fi';
import './StatsCards.css';

export default function StatsCards({ data }) {
  const stats = [
    { label: 'Completed Tasks', value: data.completedTasks.length, detail: 'Finished', icon: <FiCheckCircle /> },
    { label: 'Pending Tasks', value: data.pendingTasks.length, detail: 'Still active', icon: <FiClock /> },
    { label: 'Notes Count', value: data.notes.length, detail: 'Saved ideas', icon: <FiFileText /> },
    { label: 'High Priority', value: data.highPriorityTasks.length, detail: 'Needs attention', icon: <FiAlertTriangle /> },
    { label: 'Today\'s Tasks', value: data.todayTasks.length, detail: 'Scheduled today', icon: <FiTarget /> },
    { label: 'Overdue Tasks', value: data.overdueTasks.length, detail: 'Past due', icon: <FiAlertTriangle /> },
  ];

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
