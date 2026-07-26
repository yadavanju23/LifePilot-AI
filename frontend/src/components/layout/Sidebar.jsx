import { NavLink } from 'react-router-dom';
import {
  FiGrid,
  FiCheckSquare,
  FiFileText,
  FiCalendar,
  FiBarChart2,
  FiCpu,
  FiUser,
  FiSettings,
  FiLogOut,
} from 'react-icons/fi';
import './Sidebar.css';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: <FiGrid /> },
  { to: '/tasks', label: 'Tasks', icon: <FiCheckSquare /> },
  { to: '/notes', label: 'Notes', icon: <FiFileText /> },
  { to: '/calendar', label: 'Calendar', icon: <FiCalendar /> },
  { to: '/analytics', label: 'Analytics', icon: <FiBarChart2 /> },
  { to: '/ai-assistant', label: 'AI Assistant', icon: <FiCpu /> },
  { to: '/profile', label: 'Profile', icon: <FiUser /> },
  { to: '/settings', label: 'Settings', icon: <FiSettings /> },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <div className="sidebar__brand-mark">LP</div>
        <div>
          <h3>LifePilot AI</h3>
          <p>Productivity OS</p>
        </div>
      </div>

      <nav className="sidebar__nav">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} className={({ isActive }) => `sidebar__link ${isActive ? 'active' : ''}`}>
            <span className="sidebar__icon">{link.icon}</span>
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <button className="sidebar__logout">
        <FiLogOut />
        <span>Logout</span>
      </button>
    </aside>
  );
}
