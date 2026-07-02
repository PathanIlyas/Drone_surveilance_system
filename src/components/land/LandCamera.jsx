import { Badge } from 'react-bootstrap';
import { MdVideocam } from 'react-icons/md';

const LandCamera = ({ robot }) => {
  if (!robot) return null;

  return (
    <div className="glass-card p-2">
      <div className="d-flex justify-content-between align-items-center mb-2 px-1">
        <span className="live-indicator">Land Camera</span>
        <Badge bg="dark">{robot.id}</Badge>
      </div>
      <div className="land-camera scan-line">
        <div className="drone-feed-placeholder">
          <MdVideocam size={48} className="text-muted-sx mb-2" />
          <span className="text-muted-sx">LIVE — {robot.name}</span>
          {robot.weaponDetected > 0 && (
            <div className="detection-overlay" style={{ top: '30%', left: '40%', width: '80px', height: '100px' }}>
              <div className="detection-label">WEAPON {robot.weaponDetected}</div>
            </div>
          )}
          {robot.humanDetected > 0 && (
            <div className="detection-overlay" style={{ top: '50%', left: '20%', width: '60px', height: '120px', borderColor: 'var(--sx-warning)' }}>
              <div className="detection-label" style={{ background: 'var(--sx-warning)' }}>HUMAN</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LandCamera;
