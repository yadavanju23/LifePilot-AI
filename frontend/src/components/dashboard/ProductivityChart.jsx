import './ProductivityChart.css';

export default function ProductivityChart({ data }) {
  const weekly = data?.weeklyActivity || [];
  const maxValue = Math.max(...weekly.map((item) => item.count), 1);

  return (
    <section className="panel-card chart-card">
      <div className="section-heading">
        <h3>Weekly Task Activity</h3>
        <span>Real task activity</span>
      </div>
      <div className="chart-bars">
        {weekly.map((item) => (
          <div key={item.label} className="chart-bar-wrap">
            <div className="chart-bar" style={{ height: `${Math.max((item.count / maxValue) * 100, 10)}%` }} />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
