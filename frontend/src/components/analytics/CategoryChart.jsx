export default function CategoryChart({ data }) {
  const items = Object.entries(data.categoryCounts || {}).sort((left, right) => right[1] - left[1]);

  return (
    <div className="analytics-panel">
      <div className="analytics-panel__header">
        <h3>Tasks by category</h3>
        <span>Grouped from tasks</span>
      </div>
      <div className="analytics-list">
        {items.map(([category, count]) => (
          <div key={category} className="analytics-list__row">
            <span>{category}</span>
            <strong>{count}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
