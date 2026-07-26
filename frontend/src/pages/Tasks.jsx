import MainLayout from '../components/layout/MainLayout';
import '../styles/page-shell.css';

const tasks = [
  { title: 'Design onboarding flow', priority: 'High', status: 'In Review', assignee: 'Mina' },
  { title: 'Prepare sprint summary', priority: 'Medium', status: 'Pending', assignee: 'You' },
  { title: 'Archive completed ideas', priority: 'Low', status: 'Done', assignee: 'Alicia' },
];

export default function Tasks() {
  return (
    <MainLayout>
      <section className="page-shell">
        <div className="page-shell__header">
          <div>
            <p className="page-shell__eyebrow">Workspace</p>
            <h2>Tasks</h2>
          </div>
          <button className="page-shell__primary">+ Create Task</button>
        </div>

        <div className="page-shell__toolbar">
          <input type="text" placeholder="Search tasks" />
          <select>
            <option>All Status</option>
            <option>Pending</option>
            <option>In Review</option>
            <option>Done</option>
          </select>
        </div>

        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>Task</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Assignee</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.title}>
                  <td>{task.title}</td>
                  <td><span className={`pill pill-${task.priority.toLowerCase()}`}>{task.priority}</span></td>
                  <td><span className={`pill pill-${task.status.toLowerCase().replace(/\s+/g, '-')}`}>{task.status}</span></td>
                  <td>{task.assignee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </MainLayout>
  );
}
