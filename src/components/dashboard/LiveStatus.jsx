import { dashboardStats } from '../../utils/fakeData';

const LiveStatus = () => {
  const statuses = [
    { label: 'Systems Online', value: '99.8%', status: 'online' },
    { label: 'Network Latency', value: '12ms', status: 'online' },
    { label: 'AI Processing', value: 'Active', status: 'online' },
    { label: 'Satellite Link', value: 'Connected', status: 'online' },
    { label: 'Encryption', value: 'AES-256', status: 'online' },
    { label: 'Coverage', value: `${dashboardStats.coveragePercent}%`, status: 'online' },
  ];

  return (
    <div className="glass-card p-3">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h6 className="text-primary-sx mb-0">Live System Status</h6>
        <span className="live-indicator">Operational</span>
      </div>
      <div className="status-panel">
        {statuses.map((item) => (
          <div key={item.label} className="status-item">
            <div className="status-item-value">{item.value}</div>
            <div className="status-item-label">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveStatus;
