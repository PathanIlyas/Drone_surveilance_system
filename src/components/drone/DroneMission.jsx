import { missions } from '../../utils/fakeData';
import { Badge } from 'react-bootstrap';

const DroneMission = ({ drone }) => {
  if (!drone) return null;

  const mission = missions.find((m) => m.id === drone.mission);

  return (
    <div className="glass-card p-3">
      <h6 className="text-primary-sx mb-3">Mission Details</h6>
      {mission ? (
        <>
          <div className="d-flex justify-content-between mb-2">
            <strong>{mission.name}</strong>
            <Badge bg="info">{mission.status}</Badge>
          </div>
          <p className="text-muted-sx mb-2" style={{ fontSize: '0.9rem' }}>
            {mission.id} · Zone: {mission.zone}
          </p>
          <div className="mission-progress-bar">
            <div className="mission-progress-fill" style={{ width: `${mission.progress}%` }} />
          </div>
          <div className="d-flex justify-content-between mt-1">
            <small className="text-muted-sx">{mission.progress}% complete</small>
            <small className="text-muted-sx">ETA: {mission.eta}</small>
          </div>
        </>
      ) : (
        <p className="text-muted-sx mb-0">No active mission — {drone.mission}</p>
      )}
    </div>
  );
};

export default DroneMission;
