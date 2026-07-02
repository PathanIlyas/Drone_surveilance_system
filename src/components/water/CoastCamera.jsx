import { Badge } from 'react-bootstrap';
import { MdVideocam } from 'react-icons/md';

const CoastCamera = ({ boat }) => {
  if (!boat) return null;

  return (
    <div className="glass-card p-2">
      <div className="d-flex justify-content-between align-items-center mb-2 px-1">
        <span className="live-indicator">Coast Monitor</span>
        <Badge bg="dark">{boat.id}</Badge>
      </div>
      <div className="coast-camera scan-line">
        <div className="horizon-line" />
        <div className="wave-animation" />
        <div className="drone-feed-placeholder" style={{ background: 'transparent', height: '100%' }}>
          <MdVideocam size={48} className="text-muted-sx mb-2" />
          <span className="text-muted-sx">COAST CAM — {boat.name}</span>
          {boat.borderIntrusion > 0 && (
            <Badge bg="danger" className="mt-2">BORDER INTRUSION DETECTED</Badge>
          )}
        </div>
      </div>
    </div>
  );
};

export default CoastCamera;
