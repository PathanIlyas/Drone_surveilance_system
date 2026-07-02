import LeafletMap from './LeafletMap';
import { restrictedZones } from '../../utils/fakeData';

const RestrictedZone = ({ height = '350px' }) => {
  const circles = restrictedZones.map((zone) => ({
    center: zone.center,
    radius: zone.radius,
    color: zone.color,
  }));

  const markers = restrictedZones.map((zone) => ({
    lat: zone.center[0],
    lng: zone.center[1],
    popup: `<strong>${zone.name}</strong><br/>Type: ${zone.type}<br/>Radius: ${zone.radius}m`,
  }));

  return (
    <div className="glass-card p-2">
      <LeafletMap height={height} circles={circles} markers={markers} />
    </div>
  );
};

export default RestrictedZone;
