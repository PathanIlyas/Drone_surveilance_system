import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline, Polygon, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect } from 'react';
import { MAP_DEFAULT_CENTER, MAP_DEFAULT_ZOOM } from '../../utils/constants';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const MapResizer = () => {
  const map = useMap();
  useEffect(() => {
    const timer = setTimeout(() => map.invalidateSize(), 200);
    return () => clearTimeout(timer);
  }, [map]);
  return null;
};

const LeafletMap = ({
  center = MAP_DEFAULT_CENTER,
  zoom = MAP_DEFAULT_ZOOM,
  height = '400px',
  markers = [],
  circles = [],
  polylines = [],
  polygons = [],
  dark = true,
}) => {
  const tileUrl = dark
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

  return (
    <div style={{ height, width: '100%' }}>
      <MapContainer center={center} zoom={zoom} style={{ height: '100%', width: '100%' }} scrollWheelZoom>
        <TileLayer attribution='&copy; OpenStreetMap &copy; CARTO' url={tileUrl} />
        <MapResizer />
        {markers.map((m, i) => (
          <Marker key={i} position={[m.lat, m.lng]}>
            {m.popup && <Popup>{m.popup}</Popup>}
          </Marker>
        ))}
        {circles.map((c, i) => (
          <Circle
            key={i}
            center={c.center}
            radius={c.radius}
            pathOptions={{ color: c.color || '#ff3366', fillColor: c.color || '#ff3366', fillOpacity: 0.15 }}
          />
        ))}
        {polylines.map((p, i) => (
          <Polyline key={i} positions={p.positions} pathOptions={{ color: p.color || '#00ff88', weight: 3 }} />
        ))}
        {polygons.map((p, i) => (
          <Polygon
            key={i}
            positions={p.positions}
            pathOptions={{ color: p.color || '#ffc107', fillColor: p.color || '#ffc107', fillOpacity: 0.1 }}
          />
        ))}
      </MapContainer>
    </div>
  );
};

export default LeafletMap;
