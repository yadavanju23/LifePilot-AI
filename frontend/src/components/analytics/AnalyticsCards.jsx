export default function AnalyticsCards({ data }) {
  const cards = [
    { label: "Total Tasks", value: data.tasks.length, tone: "primary" },
    { label: "Completed", value: data.completedTasks.length, tone: "success" },
    { label: "Pending", value: data.pendingTasks.length, tone: "warning" },
    { label: "High Priority", value: data.highPriority.length, tone: "danger" },
    { label: "Notes", value: data.notes.length, tone: "info" },
    { label: "Completion %", value: `${data.completionRate}%`, tone: "accent" },
  ];

  return (
    <div className="analytics-cards">
      {cards.map((card) => (
        <article key={card.label} className={`analytics-card analytics-card--${card.tone}`}>
          <p>{card.label}</p>
          <h3>{card.value}</h3>
        </article>
      ))}
    </div>
  );
}
