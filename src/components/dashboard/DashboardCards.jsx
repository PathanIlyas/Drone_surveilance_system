import { motion } from 'framer-motion';
import { dashboardStats } from '../../utils/fakeData';
import { FaShip } from 'react-icons/fa';
import { TbDrone } from 'react-icons/tb';
import { GiRobotLeg } from 'react-icons/gi';
import { MdSecurity, MdGpsFixed, MdWarning, MdAnalytics } from 'react-icons/md';

const cards = [
  { key: 'drones', label: 'Active Drones', value: dashboardStats.activeDrones, icon: TbDrone, color: '#00ff88' },
  { key: 'robots', label: 'Ground Units', value: dashboardStats.activeRobots, icon: GiRobotLeg, color: '#ff6b35' },
  { key: 'boats', label: 'Marine Units', value: dashboardStats.activeBoats, icon: FaShip, color: '#00d4ff' },
  { key: 'threats', label: 'Total Threats', value: dashboardStats.totalThreats, icon: MdSecurity, color: '#ff3366' },
  { key: 'critical', label: 'Critical Alerts', value: dashboardStats.criticalAlerts, icon: MdWarning, color: '#ff3366' },
  { key: 'missions', label: 'Active Missions', value: dashboardStats.missionsActive, icon: MdGpsFixed, color: '#00d4ff' },
  { key: 'coverage', label: 'Coverage', value: `${dashboardStats.coveragePercent}%`, icon: MdAnalytics, color: '#00ff88' },
  { key: 'accuracy', label: 'AI Accuracy', value: `${dashboardStats.aiAccuracy}%`, icon: MdAnalytics, color: '#ffc107' },
];

const DashboardCards = () => {
  return (
    <>
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.key}
            className="dashboard-stat-card glass-card"
            style={{ '--stat-color': card.color, gridColumn: 'span 3' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -3 }}
          >
            <Icon className="stat-icon" style={{ color: card.color }} />
            <div className="stat-value">{card.value}</div>
            <div className="stat-label">{card.label}</div>
          </motion.div>
        );
      })}
    </>
  );
};

export default DashboardCards;
