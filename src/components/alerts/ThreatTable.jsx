import useAlerts from '../../hooks/useAlerts';
import { formatDateTime, formatPercent } from '../../utils/helpers';
import { Badge, Table } from 'react-bootstrap';

const ThreatTable = ({ filter = 'all' }) => {
  const { alerts } = useAlerts();

  const filtered = alerts.filter((a) => {
    if (filter === 'active') return a.status === 'active' || a.status === 'investigating';
    if (filter === 'critical') return a.severity === 'critical';
    if (filter === 'resolved') return a.status === 'resolved';
    return true;
  });

  return (
    <div className="table-responsive">
      <Table hover variant="dark" className="mb-0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Threat</th>
            <th>Camera</th>
            <th>Location</th>
            <th>Time</th>
            <th>Confidence</th>
            <th>Severity</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((alert) => (
            <tr key={alert.id} className={alert.severity === 'critical' ? 'threat-table-row-critical' : ''}>
              <td><code>{alert.id}</code></td>
              <td><strong>{alert.type}</strong></td>
              <td>{alert.camera}</td>
              <td>{alert.location}</td>
              <td>{formatDateTime(new Date(alert.time))}</td>
              <td>{formatPercent(alert.confidence)}</td>
              <td>
                <Badge className={`badge-${alert.severity}`}>{alert.severity}</Badge>
              </td>
              <td>
                <Badge bg={alert.status === 'resolved' ? 'success' : 'warning'}>{alert.status}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default ThreatTable;
