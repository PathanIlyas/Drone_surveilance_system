import { missions } from '../../utils/fakeData';
import { getStatusBadgeClass } from '../../utils/helpers';
import { Badge } from 'react-bootstrap';

const MissionStatus = () => {
  return (
    <div className="glass-card p-3">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h6 className="text-primary-sx mb-0">Mission Status</h6>
        <Badge bg="info">{missions.filter((m) => m.status === 'active').length} Active</Badge>
      </div>
      <div className="mission-list">
        {missions.slice(0, 5).map((mission) => (
          <div key={mission.id} className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <span className="fw-semibold">{mission.name}</span>
              <Badge className={getStatusBadgeClass(mission.status)}>{mission.status}</Badge>
            </div>
            <small className="text-muted-sx">{mission.id} · {mission.type} · {mission.zone}</small>
            <div className="mission-progress-bar mt-2">
              <div className="mission-progress-fill" style={{ width: `${mission.progress}%` }} />
            </div>
            <div className="d-flex justify-content-between mt-1">
              <small className="text-muted-sx">{mission.progress}%</small>
              <small className="text-muted-sx">ETA: {mission.eta}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MissionStatus;
