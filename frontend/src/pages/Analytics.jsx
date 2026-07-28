import { useEffect, useMemo, useState } from "react";
import AnalyticsCards from "../components/analytics/AnalyticsCards";
import AnalyticsFilters from "../components/analytics/AnalyticsFilters";
import CategoryChart from "../components/analytics/CategoryChart";
import DashboardSummary from "../components/analytics/DashboardSummary";
import PriorityChart from "../components/analytics/PriorityChart";
import ProductivityScore from "../components/analytics/ProductivityScore";
import TaskCompletionChart from "../components/analytics/TaskCompletionChart";
import WeeklyActivityChart from "../components/analytics/WeeklyActivityChart";
import MainLayout from "../components/layout/MainLayout";
import "../styles/page-shell.css";
import "../styles/calendar-analytics.css";
import { getAnalyticsData } from "../services/analyticsService";

export default function Analytics() {
  const [data, setData] = useState(null);
  const [timeframe, setTimeframe] = useState("week");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const analytics = await getAnalyticsData();
        setData(analytics);
      } catch (error) {
        console.error("Error loading analytics:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const summary = useMemo(() => {
    if (!data) return null;

    if (timeframe === "month") {
      return {
        ...data,
        weeklyActivity: data.weeklyActivity.slice(0, 4),
      };
    }

    return data;
  }, [data, timeframe]);

  if (loading || !summary) {
    return (
      <MainLayout>
        <section className="page-shell">
          <div className="page-shell__header">
            <div>
              <p className="page-shell__eyebrow">Insights</p>
              <h2>Analytics</h2>
            </div>
          </div>
          <div className="analytics-panel">Loading analytics...</div>
        </section>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <section className="page-shell">
        <div className="page-shell__header">
          <div>
            <p className="page-shell__eyebrow">Insights</p>
            <h2>Analytics</h2>
          </div>
        </div>

        <AnalyticsFilters timeframe={timeframe} onTimeframeChange={setTimeframe} />
        <AnalyticsCards data={summary} />

        <div className="analytics-grid">
          <TaskCompletionChart data={summary} />
          <PriorityChart data={summary} />
          <CategoryChart data={summary} />
          <WeeklyActivityChart data={summary} />
          <ProductivityScore data={summary} />
          <DashboardSummary data={summary} />
        </div>
      </section>
    </MainLayout>
  );
}
