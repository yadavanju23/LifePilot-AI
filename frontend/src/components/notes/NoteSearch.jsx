export default function NoteSearch({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search notes"
      value={value}
      onChange={(event) => onChange?.(event.target.value)}
    />
  );
}
