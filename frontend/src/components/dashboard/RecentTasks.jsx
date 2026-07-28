import { FiCircle, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import './RecentTasks.css';

export default function RecentTasks({ tasks = [] }) {
  return (
    <section className="panel-card">
      <div className="section-heading">
        <h3>Recent Tasks</h3>
        <Link className="text-btn" to="/tasks">View all <FiArrowRight /></Link>
      </div>
      <ul className="task-list">
        {tasks.length ? tasks.map((task) => (
          <li key={task.id} className="task-item">
            <div className="task-item__left">
              <FiCircle />
              <div>
                <h4>{task.title}</h4>
                <p>{task.due_date ? new Date(task.due_date).toLocaleDateString() : 'No due date'}</p>
              </div>
            </div>
            <span className={`task-badge ${(task.status || 'Pending').toLowerCase().replace(/\s+/g, '-')}`}>{task.status || 'Pending'}</span>
          </li>
        )) : <li className="task-item"><p>No tasks available yet.</p></li>}
      </ul>
    </section>
  );
}
