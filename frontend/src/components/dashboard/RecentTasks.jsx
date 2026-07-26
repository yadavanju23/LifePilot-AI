import { FiCircle, FiArrowRight } from 'react-icons/fi';
import './RecentTasks.css';

const tasks = [
  { title: 'Finalize onboarding flow', status: 'In Review', time: '2:30 PM' },
  { title: 'Prep sprint goals', status: 'Pending', time: '4:00 PM' },
  { title: 'Review client notes', status: 'Done', time: 'Today' },
];

export default function RecentTasks() {
  return (
    <section className="panel-card">
      <div className="section-heading">
        <h3>Today’s Tasks</h3>
        <button className="text-btn">View all <FiArrowRight /></button>
      </div>
      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.title} className="task-item">
            <div className="task-item__left">
              <FiCircle />
              <div>
                <h4>{task.title}</h4>
                <p>{task.time}</p>
              </div>
            </div>
            <span className={`task-badge ${task.status.toLowerCase().replace(/\s+/g, '-')}`}>{task.status}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
