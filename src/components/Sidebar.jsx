import { NavLink } from 'react-router-dom';
import { useVisitors } from '../context/VisitorContext';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: '⌂', end: true },
  { to: '/visitors', label: 'Visitors', icon: '☰' },
  { to: '/add-visitor', label: 'Register Visitor', icon: '＋' },
  { to: '/reports', label: 'Reports', icon: '⤓' },
];

export default function Sidebar() {
  const { stats } = useVisitors();

  return (
    <aside className="sidebar">
      <nav className="sidebar__nav">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`}
          >
            <span className="sidebar__icon" aria-hidden="true">
              {item.icon}
            </span>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar__footer">
        <p className="sidebar__footer-label">Currently Inside</p>
        <p className="sidebar__footer-count">{stats.insideCount}</p>
      </div>
    </aside>
  );
}
