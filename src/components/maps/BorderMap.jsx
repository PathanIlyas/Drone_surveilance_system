import LeafletMap from './LeafletMap';
import { borderCoordinates } from '../../utils/fakeData';

const BorderMap = ({ height = '400px' }) => {
  const polygons = [{
    positions: borderCoordinates,
    color: '#ffc107',
  }];

  return (
    <div className="glass-card p-2">
      <LeafletMap height={height} polygons={polygons} zoom={11} />
    </div>
  );
};

export default BorderMap;
