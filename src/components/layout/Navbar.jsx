import { Navbar as BSNavbar, Nav, Dropdown, Badge } from 'react-bootstrap';
import { MdMenu, MdNotifications, MdDarkMode, MdLightMode, MdLogout, MdPerson } from 'react-icons/md';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../hooks/useTheme';
import useAlerts from '../../hooks/useAlerts';
import SearchBar from '../common/SearchBar';
import AlertCounter from '../alerts/AlertCounter';
import { formatTime } from '../../utils/helpers';
import { useState, useEffect } from 'react';

const Navbar = ({ onToggleSidebar, searchQuery, onSearchChange }) => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { getCriticalCount } = useAlerts();
  const [currentTime, setCurrentTime] = useState(formatTime());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(formatTime()), 1000);
    return () => clearInterval(timer);
  }, []);

  const criticalCount = getCriticalCount();

  return (
    <BSNavbar className="sx-navbar glass-card" expand="lg">
      <button className="navbar-toggle d-lg-none" onClick={onToggleSidebar} aria-label="Toggle menu">
        <MdMenu size={24} />
      </button>

      <div className="navbar-search-wrapper d-none d-md-block">
        <SearchBar
          value={searchQuery}
          onChange={onSearchChange}
          placeholder="Search threats, units, missions..."
        />
      </div>

      <Nav className="ms-auto align-items-center gap-2">
        <span className="navbar-time d-none d-sm-block text-muted-sx">{currentTime} UTC</span>

        <button className="navbar-icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
          {isDark ? <MdLightMode size={20} /> : <MdDarkMode size={20} />}
        </button>

        <Dropdown align="end">
          <Dropdown.Toggle as="button" className="navbar-icon-btn position-relative">
            <MdNotifications size={20} />
            {criticalCount > 0 && (
              <Badge bg="danger" className="navbar-badge">
                {criticalCount}
              </Badge>
            )}
          </Dropdown.Toggle>
          <Dropdown.Menu className="glass-card border-secondary">
            <Dropdown.Header className="text-primary-sx">Active Alerts</Dropdown.Header>
            <Dropdown.ItemText>
              <AlertCounter />
            </Dropdown.ItemText>
          </Dropdown.Menu>
        </Dropdown>

        <Dropdown align="end">
          <Dropdown.Toggle as="button" className="navbar-user-btn">
            <MdPerson size={18} />
            <span className="d-none d-md-inline">{user?.name || 'Operator'}</span>
          </Dropdown.Toggle>
          <Dropdown.Menu className="glass-card border-secondary">
            <Dropdown.Header>
              <strong>{user?.name}</strong>
              <br />
              <small className="text-muted-sx">{user?.rank} · {user?.role}</small>
            </Dropdown.Header>
            <Dropdown.Divider />
            <Dropdown.Item onClick={logout}>
              <MdLogout className="me-2" /> Logout
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </Nav>

      <style>{`
        .sx-navbar {
          position: fixed;
          top: 0;
          right: 0;
          left: var(--sx-sidebar-width);
          height: var(--sx-navbar-height);
          z-index: 1030;
          border-radius: 0;
          border-bottom: 1px solid var(--sx-border);
          border-top: none;
          border-left: none;
          border-right: none;
          padding: 0 1.5rem;
          display: flex;
          align-items: center;
        }
        .navbar-toggle {
          background: none;
          border: none;
          color: var(--sx-text);
          cursor: pointer;
          margin-right: 1rem;
        }
        .navbar-search-wrapper {
          flex: 1;
          max-width: 400px;
        }
        .navbar-time {
          font-family: var(--sx-font-display);
          font-size: 0.85rem;
          letter-spacing: 0.05em;
        }
        .navbar-icon-btn {
          background: rgba(0, 255, 136, 0.05);
          border: 1px solid var(--sx-border);
          border-radius: 8px;
          color: var(--sx-text);
          padding: 0.5rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          transition: all 0.2s ease;
        }
        .navbar-icon-btn:hover {
          border-color: var(--sx-primary);
          color: var(--sx-primary);
        }
        .navbar-user-btn {
          background: rgba(0, 255, 136, 0.1);
          border: 1px solid var(--sx-border);
          border-radius: 8px;
          color: var(--sx-text);
          padding: 0.4rem 0.75rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.9rem;
        }
        .navbar-badge {
          position: absolute;
          top: -4px;
          right: -4px;
          font-size: 0.65rem;
        }
        @media (max-width: 991.98px) {
          .sx-navbar {
            left: 0;
          }
        }
      `}</style>
    </BSNavbar>
  );
};

export default Navbar;
