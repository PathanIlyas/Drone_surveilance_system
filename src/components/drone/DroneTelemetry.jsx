import { formatCoordinate } from '../../utils/helpers';

const DroneTelemetry = ({ drone }) => {
  if (!drone) return null;

  const items = [
    { label: 'Altitude', value: `${drone.altitude} m` },
    { label: 'Speed', value: `${drone.speed} km/h` },
    { label: 'Heading', value: `${drone.heading}°` },
    { label: 'Signal', value: `${drone.signal}%` },
    { label: 'GPS', value: formatCoordinate(drone.lat, drone.lng) },
    { label: 'Camera', value: drone.camera },
  ];

  return (
    <div className="glass-card p-3">
      <h6 className="text-primary-sx mb-3">Telemetry — {drone.name}</h6>
      <div className="telemetry-grid">
        {items.map((item) => (
          <div key={item.label} className="telemetry-item">
            <div className="telemetry-value">{item.value}</div>
            <div className="telemetry-label">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DroneTelemetry;
