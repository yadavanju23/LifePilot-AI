import MainLayout from '../components/layout/MainLayout';
import WelcomeCard from '../components/dashboard/WelcomeCard';
import StatsCards from '../components/dashboard/StatsCards';
import QuickActions from '../components/dashboard/QuickActions';
import RecentTasks from '../components/dashboard/RecentTasks';
import RecentNotes from '../components/dashboard/RecentNotes';
import ProductivityChart from '../components/dashboard/ProductivityChart';
import '../styles/dashboard-page.css';

export default function Dashboard() {
  return (
    <MainLayout>
      <div className="dashboard-page">
        <WelcomeCard />
        <StatsCards />
        <div className="dashboard-grid">
          <div className="dashboard-grid__main">
            <RecentTasks />
            <QuickActions />
          </div>
          <div className="dashboard-grid__side">
            <RecentNotes />
            <ProductivityChart />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
