import './ProductivityChart.css';

const bars = [60, 78, 72, 84, 90, 76, 88];

export default function ProductivityChart() {
  return (
    <section className="panel-card chart-card">
      <div className="section-heading">
        <h3>Productivity Chart</h3>
        <span>Weekly trend</span>
      </div>
      <div className="chart-bars">
        {bars.map((height, index) => (
          <div key={index} className="chart-bar-wrap">
            <div className="chart-bar" style={{ height: `${height}%` }} />
            <span>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
