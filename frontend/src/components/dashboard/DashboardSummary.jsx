import { useMemo } from 'react';

export default function DashboardSummary({ data, productivity }) {
  const status = useMemo(() => {
    if (productivity >= 80) return 'Excellent';
    if (productivity >= 50) return 'Good';
    return 'Needs attention';
  }, [productivity]);

  return (
    <section className="panel-card dashboard-summary">
      <div className="section-heading">
        <h3>Productivity Score</h3>
        <span>{status}</span>
      </div>
      <div className="dashboard-summary__content">
        <div className="dashboard-summary__ring" style={{ background: `conic-gradient(#2563eb ${productivity}%, #e2e8f0 0)` }}>
          <span>{productivity}%</span>
        </div>
        <div>
          <p>{data.completedTasks.length} completed of {data.tasks.length} tasks.</p>
          <p>{data.overdueTasks.length} overdue and {data.todayTasks.length} due today.</p>
        </div>
      </div>
    </section>
  );
}
