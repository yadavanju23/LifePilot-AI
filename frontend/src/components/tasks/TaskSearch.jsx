import { useMemo } from "react";

export default function TaskSearch({ value, onChange }) {
  const inputValue = useMemo(() => value || "", [value]);

  return (
    <div className="page-shell__toolbar" style={{ flex: 1 }}>
      <input
        type="text"
        placeholder="Search tasks by title"
        value={inputValue}
        onChange={(event) => onChange?.(event.target.value)}
      />
    </div>
  );
}
