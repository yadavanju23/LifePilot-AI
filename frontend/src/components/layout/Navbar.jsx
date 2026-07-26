import { FiBell, FiSearch, FiMoon, FiSun } from 'react-icons/fi';
import './Navbar.css';

export default function Navbar() {
  return (
    <header className="navbar">
      <label className="navbar__search">
        <FiSearch />
        <input type="text" placeholder="Search tasks, notes, insights..." />
      </label>

      <div className="navbar__actions">
        <button className="navbar__icon" aria-label="Notifications">
          <FiBell />
        </button>
        <button className="navbar__icon" aria-label="Toggle theme">
          <FiMoon />
        </button>
        <div className="navbar__profile">
          <div className="navbar__avatar">AS</div>
          <div>
            <p>Alicia Stone</p>
            <span>Product Designer</span>
          </div>
        </div>
      </div>
    </header>
  );
}
