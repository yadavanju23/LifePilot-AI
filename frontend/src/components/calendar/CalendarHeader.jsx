import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function CalendarHeader({ currentMonth, onPrevMonth, onNextMonth, onToday }) {
  return (
    <div className="calendar-header">
      <div>
        <p className="page-shell__eyebrow">Planning</p>
        <h3>{currentMonth.toLocaleDateString("en", { month: "long", year: "numeric" })}</h3>
      </div>

      <div className="calendar-header__actions">
        <button type="button" className="calendar-header__button" onClick={onPrevMonth}>
          <FiChevronLeft />
        </button>
        <button type="button" className="calendar-header__button calendar-header__button--primary" onClick={onToday}>
          Today
        </button>
        <button type="button" className="calendar-header__button" onClick={onNextMonth}>
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
}
