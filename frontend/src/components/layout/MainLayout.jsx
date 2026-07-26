import Sidebar from './Sidebar';
import Navbar from './Navbar';
import './MainLayout.css';

export default function MainLayout({ children }) {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-main">
        <Navbar />
        <main className="app-content">{children}</main>
      </div>
    </div>
  );
}
