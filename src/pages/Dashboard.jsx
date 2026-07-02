import { motion } from 'framer-motion';
import Header from '../components/layout/Header';
import DashboardCards from '../components/dashboard/DashboardCards';
import Statistics from '../components/dashboard/Statistics';
import LiveStatus from '../components/dashboard/LiveStatus';
import MissionStatus from '../components/dashboard/MissionStatus';
import WeatherWidget from '../components/dashboard/WeatherWidget';
import ActivityFeed from '../components/dashboard/ActivityFeed';
import ThreatTable from '../components/alerts/ThreatTable';

const Dashboard = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <Header
        title="Command Dashboard"
        subtitle="Real-time surveillance overview — All sectors"
        live
        breadcrumbs={[{ label: 'Dashboard' }]}
      />

      <div className="dashboard-grid mb-4">
        <DashboardCards />
      </div>

      <div className="row g-3 mb-4">
        <div className="col-lg-8">
          <Statistics />
        </div>
        <div className="col-lg-4">
          <WeatherWidget />
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-lg-4">
          <LiveStatus />
        </div>
        <div className="col-lg-4">
          <MissionStatus />
        </div>
        <div className="col-lg-4">
          <ActivityFeed />
        </div>
      </div>

      <div className="glass-card p-3">
        <h6 className="text-primary-sx mb-3">Recent Threats</h6>
        <ThreatTable filter="active" />
      </div>
    </motion.div>
  );
};

export default Dashboard;
