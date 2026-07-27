export default function TaskFilter({ value, onChange }) {
  return (
    <select value={value || "All"} onChange={(event) => onChange?.(event.target.value)}>
      <option value="All">All Status</option>
      <option value="Pending">Pending</option>
      <option value="In Review">In Review</option>
      <option value="Done">Done</option>
    </select>
  );
}
