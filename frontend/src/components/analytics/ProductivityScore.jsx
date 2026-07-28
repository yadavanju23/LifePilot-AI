export default function ProductivityScore({ data }) {
  const score = Math.min(100, Math.round(data.completionRate + data.notes.length * 2));

  return (
    <div className="analytics-panel analytics-panel--score">
      <div className="analytics-panel__header">
        <h3>Productivity score</h3>
        <span>Current momentum</span>
      </div>
      <div className="analytics-score">
        <div className="analytics-score__ring" style={{ background: `conic-gradient(#2563eb ${score}%, #e2e8f0 0)` }}>
          <span>{score}</span>
        </div>
        <p>Balanced focus across your open tasks and notes.</p>
      </div>
    </div>
  );
}
