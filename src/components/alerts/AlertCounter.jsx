import useAlerts from '../../hooks/useAlerts';

const AlertCounter = () => {
  const { alerts, getActiveAlerts, getCriticalCount } = useAlerts();
  const active = getActiveAlerts();
  const critical = getCriticalCount();

  return (
    <div className="alert-counter-panel">
      <div className="d-flex justify-content-between mb-2">
        <span>Total Alerts</span>
        <span className="alert-counter">{alerts.length}</span>
      </div>
      <div className="d-flex justify-content-between mb-2">
        <span>Active</span>
        <span className="alert-counter" style={{ background: 'var(--sx-warning)' }}>{active.length}</span>
      </div>
      <div className="d-flex justify-content-between">
        <span>Critical</span>
        <span className="alert-counter">{critical}</span>
      </div>
      {active.length === 0 && (
        <p className="text-muted-sx text-center mt-3 mb-0" style={{ fontSize: '0.85rem' }}>
          No active alerts
        </p>
      )}
    </div>
  );
};

export default AlertCounter;
