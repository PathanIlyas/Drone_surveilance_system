import LeafletMap from '../maps/LeafletMap';
import { robots, patrolRoutes } from '../../utils/fakeData';

const RobotMap = ({ selectedRobot, height = '400px' }) => {
  const markers = robots.map((r) => ({
    lat: r.lat,
    lng: r.lng,
    popup: `<strong>${r.name}</strong><br/>Route: ${r.route}<br/>Status: ${r.status}`,
  }));

  const route = selectedRobot && patrolRoutes[selectedRobot.route]
    ? [{ positions: patrolRoutes[selectedRobot.route], color: '#ff6b35' }]
    : [];

  const center = selectedRobot ? [selectedRobot.lat, selectedRobot.lng] : undefined;

  return (
    <div className="glass-card p-2">
      <LeafletMap height={height} center={center} zoom={selectedRobot ? 14 : 12} markers={markers} polylines={route} />
    </div>
  );
};

export default RobotMap;
