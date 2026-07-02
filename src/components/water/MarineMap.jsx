import LeafletMap from '../maps/LeafletMap';
import { boats, restrictedZones } from '../../utils/fakeData';

const MarineMap = ({ selectedBoat, height = '400px' }) => {
  const markers = boats.map((b) => ({
    lat: b.lat,
    lng: b.lng,
    popup: `<strong>${b.name}</strong><br/>Fuel: ${b.fuel}%<br/>Status: ${b.status}`,
  }));

  const marineZones = restrictedZones
    .filter((z) => z.type === 'water')
    .map((z) => ({ center: z.center, radius: z.radius, color: z.color }));

  const center = selectedBoat ? [selectedBoat.lat, selectedBoat.lng] : [25.1548, 55.3208];

  return (
    <div className="glass-card p-2">
      <LeafletMap height={height} center={center} zoom={11} markers={markers} circles={marineZones} />
    </div>
  );
};

export default MarineMap;
