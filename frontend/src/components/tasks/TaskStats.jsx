export default function TaskStats({ tasks = [] }) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.status?.toLowerCase() === "done").length;
  const pending = tasks.filter((task) => task.status?.toLowerCase() === "pending").length;
  const highPriority = tasks.filter((task) => task.priority?.toLowerCase() === "high").length;

  const stats = [
    { label: "Total Tasks", value: total },
    { label: "Completed", value: completed },
    { label: "Pending", value: pending },
    { label: "High Priority", value: highPriority },
  ];

  return (
    <div className="task-stats" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "0.9rem" }}>
      {stats.map((stat) => (
        <div key={stat.label} className="panel-card" style={{ padding: "1rem" }}>
          <p style={{ margin: 0, color: "#64748b", fontSize: "0.86rem" }}>{stat.label}</p>
          <h3 style={{ margin: "0.3rem 0 0", color: "#0f172a", fontSize: "1.35rem" }}>{stat.value}</h3>
        </div>
      ))}
    </div>
  );
}
