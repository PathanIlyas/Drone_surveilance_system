import { useState } from 'react';
import { Badge } from 'react-bootstrap';
import { MdGpsFixed, MdVideocam } from 'react-icons/md';
import { CAMERA_MODES } from '../../utils/constants';

const DroneCamera = ({ drone }) => {
  const [mode, setMode] = useState(drone?.camera || 'Standard');

  if (!drone) return null;

  const modeStyles = {
    Standard: { filter: 'none', label: 'LIVE FEED' },
    Thermal: { filter: 'hue-rotate(180deg) saturate(2) contrast(1.2)', label: 'THERMAL' },
    'Night Vision': { filter: 'brightness(0.6) contrast(1.5) hue-rotate(90deg)', label: 'NIGHT VISION' },
    'Target Tracking': { filter: 'contrast(1.3)', label: 'TARGET TRACKING' },
  };

  const current = modeStyles[mode] || modeStyles.Standard;

  return (
    <div className="glass-card p-2">
      <div className="d-flex justify-content-between align-items-center mb-2 px-1">
        <span className="live-indicator">Live Feed</span>
        <Badge bg="dark">{drone.id}</Badge>
      </div>
      <div className="camera-mode-tabs mb-2 px-1">
        {CAMERA_MODES.map((m) => (
          <button
            key={m}
            className={`camera-mode-tab ${mode === m ? 'active' : ''}`}
            onClick={() => setMode(m)}
          >
            {m}
          </button>
        ))}
      </div>
      <div className="drone-feed scan-line">
        <div className="drone-feed-placeholder" style={{ filter: current.filter }}>
          <MdVideocam size={48} className="text-muted-sx mb-2" />
          <span className="text-muted-sx">{current.label}</span>
          <span className="text-primary-sx mt-1" style={{ fontFamily: 'var(--sx-font-display)', fontSize: '0.85rem' }}>
            {drone.name} · {formatTime()}
          </span>
          {mode === 'Target Tracking' && drone.targetLocked && (
            <>
              <div className="crosshair" />
              <div className="target-locked">TARGET LOCKED</div>
            </>
          )}
        </div>
        <div className="drone-feed-overlay" />
        <div className="drone-feed-info">
          <span className="text-white" style={{ fontSize: '0.8rem' }}>
            <MdGpsFixed /> {drone.lat.toFixed(4)}, {drone.lng.toFixed(4)}
          </span>
          <span className="text-white" style={{ fontSize: '0.8rem' }}>
            ALT: {drone.altitude}m · SPD: {drone.speed}km/h
          </span>
        </div>
      </div>
    </div>
  );
};

const formatTime = () => {
  return new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date());
};

export default DroneCamera;
