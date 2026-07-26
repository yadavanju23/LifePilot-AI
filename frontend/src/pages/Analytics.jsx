import MainLayout from '../components/layout/MainLayout';
import '../styles/page-shell.css';

export default function Analytics() {
  return (
    <MainLayout>
      <section className="page-shell">
        <div className="page-shell__header">
          <div>
            <p className="page-shell__eyebrow">Insights</p>
            <h2>Analytics</h2>
          </div>
        </div>

        <div className="stats-grid analytics-grid">
          <article className="panel-card">
            <h3>Weekly Progress</h3>
            <p className="metric">84%</p>
            <span>Steady momentum</span>
          </article>
          <article className="panel-card">
            <h3>Monthly Progress</h3>
            <p className="metric">71%</p>
            <span>Strong consistency</span>
          </article>
          <article className="panel-card">
            <h3>Deep Work</h3>
            <p className="metric">6.2h</p>
            <span>Focused time</span>
          </article>
        </div>

        <div className="panel-card chart-card">
          <div className="section-heading">
            <h3>Trends</h3>
            <span>Last 30 days</span>
          </div>
          <div className="chart-bars">
            {[55, 68, 72, 80, 75, 90, 86].map((height, index) => (
              <div key={index} className="chart-bar-wrap">
                <div className="chart-bar" style={{ height: `${height}%` }} />
                <span>{['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7'][index]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
