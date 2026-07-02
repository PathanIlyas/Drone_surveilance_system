import useAlerts from '../../hooks/useAlerts';
import { formatDateTime } from '../../utils/helpers';
import { Badge } from 'react-bootstrap';

const AlertHistory = ({ limit = null, onSelect }) => {
  const { alerts } = useAlerts();
  const displayAlerts = limit ? alerts.slice(0, limit) : alerts;

  return (
    <div className="alert-history">
      {displayAlerts.map((alert) => (
        <div
          key={alert.id}
          className="alert-history-item"
          onClick={() => onSelect?.(alert)}
        >
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <span className={`severity-dot ${alert.severity}`} />
              <strong>{alert.type}</strong>
              <p className="text-muted-sx mb-0 mt-1" style={{ fontSize: '0.85rem' }}>
                {alert.camera} · {alert.location}
              </p>
            </div>
            <div className="text-end">
              <Badge bg={alert.status === 'resolved' ? 'success' : alert.severity === 'critical' ? 'danger' : 'warning'}>
                {alert.status}
              </Badge>
              <p className="text-muted-sx mb-0 mt-1" style={{ fontSize: '0.75rem' }}>
                {formatDateTime(new Date(alert.time))}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AlertHistory;
