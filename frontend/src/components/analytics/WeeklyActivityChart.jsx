export default function WeeklyActivityChart({ data }) {
  return (
    <div className="analytics-panel">
      <div className="analytics-panel__header">
        <h3>Weekly productivity</h3>
        <span>Tasks logged this week</span>
      </div>
      <div className="analytics-line">
        {data.weeklyActivity.map((item) => (
          <div key={item.label} className="analytics-line__item">
            <div className="analytics-line__bar" style={{ height: `${Math.max(item.count * 20, 8)}px` }} />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
