import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MdDashboard,
  MdSecurity,
  MdGpsFixed,
  MdAssessment,
  MdNotificationsActive,
  MdSettings,
  MdClose,
} from 'react-icons/md';
import { GiRobotLeg } from 'react-icons/gi';
import { FaShip } from 'react-icons/fa';
import { TbDrone } from 'react-icons/tb';
import { NAV_ITEMS, APP_NAME } from '../../utils/constants';

const iconMap = {
  MdDashboard,
  GiRobotLeg,
  TbDrone,
  FaShip,
  MdSecurity,
  MdGpsFixed,
  MdAssessment,
  MdNotificationsActive,
  MdSettings,
};

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar glass-card ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <img src="/icons/shield.svg" alt="Sentinel-X" width="36" height="36" />
            <div>
              <h5 className="mb-0 text-primary-sx">{APP_NAME}</h5>
              <small className="text-muted-sx">Surveillance System</small>
            </div>
          </div>
          <button className="sidebar-close d-lg-none" onClick={onClose} aria-label="Close sidebar">
            <MdClose size={24} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <NavLink
                  to={item.path}
                  className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={onClose}
                  end={item.path === '/'}
                >
                  {Icon && <Icon className="sidebar-icon" />}
                  <span>{item.label}</span>
                </NavLink>
              </motion.div>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="radar-container">
            <div className="radar-circle" />
            <div className="radar-circle" />
            <div className="radar-circle" />
            <div className="radar-circle" />
            <div className="radar-sweep" />
            <div className="radar-dot" style={{ top: '30%', left: '60%' }} />
            <div className="radar-dot" style={{ top: '55%', left: '35%', background: 'var(--sx-warning)' }} />
          </div>
          <p className="text-muted-sx text-center mt-2 mb-0" style={{ fontSize: '0.75rem' }}>
            Sector Scan Active
          </p>
        </div>
      </aside>

      <style>{`
        .sidebar {
          position: fixed;
          top: 0;
          left: 0;
          width: var(--sx-sidebar-width);
          height: 100vh;
          z-index: 1040;
          border-radius: 0;
          border-right: 1px solid var(--sx-border);
          border-top: none;
          border-bottom: none;
          border-left: none;
          display: flex;
          flex-direction: column;
          padding: 0;
        }
        .sidebar-header {
          padding: 1.25rem;
          border-bottom: 1px solid var(--sx-border);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .sidebar-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .sidebar-close {
          background: none;
          border: none;
          color: var(--sx-text);
          cursor: pointer;
        }
        .sidebar-nav {
          flex: 1;
          padding: 1rem 0.75rem;
          overflow-y: auto;
        }
        .sidebar-link {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          border-radius: 8px;
          color: var(--sx-text-muted);
          text-decoration: none;
          margin-bottom: 0.25rem;
          transition: all 0.2s ease;
          font-weight: 600;
          font-size: 0.95rem;
        }
        .sidebar-link:hover {
          color: var(--sx-primary);
          background: rgba(0, 255, 136, 0.05);
        }
        .sidebar-link.active {
          color: var(--sx-primary);
          background: rgba(0, 255, 136, 0.1);
          border-left: 3px solid var(--sx-primary);
        }
        .sidebar-icon {
          font-size: 1.25rem;
          flex-shrink: 0;
        }
        .sidebar-footer {
          padding: 1rem;
          border-top: 1px solid var(--sx-border);
        }
        .sidebar-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 1035;
        }
        @media (max-width: 991.98px) {
          .sidebar {
            width: 260px;
          }
        }
      `}</style>
    </>
  );
};

export default Sidebar;
