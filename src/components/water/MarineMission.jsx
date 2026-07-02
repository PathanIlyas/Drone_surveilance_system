import { missions } from '../../utils/fakeData';
import { Badge } from 'react-bootstrap';

const MarineMission = ({ boat }) => {
  if (!boat) return null;

  const mission = missions.find((m) => m.id === boat.mission);

  return (
    <div className="glass-card p-3 marine-mission-card">
      <h6 className="text-primary-sx mb-3">Marine Mission</h6>
      {mission ? (
        <>
          <div className="d-flex justify-content-between mb-2">
            <strong>{mission.name}</strong>
            <Badge bg="info">{mission.status}</Badge>
          </div>
          <p className="text-muted-sx mb-2">{mission.zone}</p>
          <div className="mission-progress-bar">
            <div className="mission-progress-fill" style={{ width: `${mission.progress}%` }} />
          </div>
          <small className="text-muted-sx">{mission.progress}% · ETA: {mission.eta}</small>
        </>
      ) : (
        <p className="text-muted-sx mb-0">Standby — No active mission</p>
      )}
    </div>
  );
};

export default MarineMission;
