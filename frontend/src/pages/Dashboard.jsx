import { useEffect, useMemo, useState } from 'react';
import MainLayout from '../components/layout/MainLayout';
import WelcomeCard from '../components/dashboard/WelcomeCard';
import StatsCards from '../components/dashboard/StatsCards';
import QuickActions from '../components/dashboard/QuickActions';
import RecentTasks from '../components/dashboard/RecentTasks';
import RecentNotes from '../components/dashboard/RecentNotes';
import ProductivityChart from '../components/dashboard/ProductivityChart';
import DashboardSummary from '../components/dashboard/DashboardSummary';
import '../styles/dashboard-page.css';
import { calculateAnalytics, getDashboardData } from '../services/dashboardService';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const dashboardData = await getDashboardData();
        setData(dashboardData);
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const analytics = useMemo(() => {
    if (!data) return { completionPercentage: 0, message: 'Needs attention' };
    return calculateAnalytics(data);
  }, [data]);

  if (loading || !data) {
    return (
      <MainLayout>
        <div className="dashboard-page">
          <div className="panel-card loading-card">Loading dashboard data...</div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="dashboard-page">
        <WelcomeCard data={data} productivity={analytics.completionPercentage} />
        <StatsCards data={data} />
        <div className="dashboard-grid">
          <div className="dashboard-grid__main">
            <RecentTasks tasks={data.tasks.slice(0, 5)} />
            <QuickActions />
            <DashboardSummary data={data} productivity={analytics.completionPercentage} />
          </div>
          <div className="dashboard-grid__side">
            <RecentNotes notes={data.notes.slice(0, 5)} />
            <ProductivityChart data={data} />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
