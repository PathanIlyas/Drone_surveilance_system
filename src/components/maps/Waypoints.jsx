import LeafletMap from './LeafletMap';
import { waypoints } from '../../utils/fakeData';

const Waypoints = ({ height = '350px', type = null }) => {
  const filtered = type ? waypoints.filter((w) => w.type === type) : waypoints;

  const markers = filtered.map((wp) => ({
    lat: wp.lat,
    lng: wp.lng,
    popup: `<strong>${wp.name}</strong><br/>Type: ${wp.type}`,
  }));

  const polylines = filtered.length > 1 ? [{
    positions: filtered.map((w) => [w.lat, w.lng]),
    color: '#00ff88',
  }] : [];

  return (
    <div className="glass-card p-2">
      <LeafletMap height={height} markers={markers} polylines={polylines} />
    </div>
  );
};

export default Waypoints;
