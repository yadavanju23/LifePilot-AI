export default function AnalyticsFilters({ timeframe, onTimeframeChange }) {
  return (
    <div className="analytics-filters">
      <button type="button" className={`analytics-filters__button ${timeframe === "week" ? "analytics-filters__button--active" : ""}`} onClick={() => onTimeframeChange("week")}>
        Weekly
      </button>
      <button type="button" className={`analytics-filters__button ${timeframe === "month" ? "analytics-filters__button--active" : ""}`} onClick={() => onTimeframeChange("month")}>
        Monthly
      </button>
    </div>
  );
}
