export default function PriorityChart({ data }) {
  const items = [
    { label: "High", value: data.highPriority.length, tone: "danger" },
    { label: "Medium", value: data.mediumPriority.length, tone: "warning" },
    { label: "Low", value: data.lowPriority.length, tone: "success" },
  ];

  return (
    <div className="analytics-panel">
      <div className="analytics-panel__header">
        <h3>Priority distribution</h3>
        <span>By task priority</span>
      </div>
      <div className="analytics-list">
        {items.map((item) => (
          <div key={item.label} className="analytics-list__row">
            <div className="analytics-list__label">
              <span className={`analytics-dot analytics-dot--${item.tone}`} />
              {item.label}
            </div>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
