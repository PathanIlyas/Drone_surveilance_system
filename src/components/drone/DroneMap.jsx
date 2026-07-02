import LeafletMap from '../maps/LeafletMap';
import { drones, restrictedZones, waypoints } from '../../utils/fakeData';

const DroneMap = ({ selectedDrone, height = '400px' }) => {
  const droneMarkers = drones.map((d) => ({
    lat: d.lat,
    lng: d.lng,
    popup: `<strong>${d.name}</strong><br/>Status: ${d.status}<br/>Battery: ${d.battery}%`,
  }));

  const noFlyZones = restrictedZones
    .filter((z) => z.type === 'air')
    .map((z) => ({ center: z.center, radius: z.radius, color: z.color }));

  const waypointLine = [{
    positions: waypoints.filter((w) => w.type === 'drone').map((w) => [w.lat, w.lng]),
    color: '#00ff88',
  }];

  const center = selectedDrone ? [selectedDrone.lat, selectedDrone.lng] : undefined;

  return (
    <div className="glass-card p-2">
      <LeafletMap
        height={height}
        center={center}
        zoom={selectedDrone ? 14 : 12}
        markers={droneMarkers}
        circles={noFlyZones}
        polylines={waypointLine}
      />
    </div>
  );
};

export default DroneMap;
