import { Badge } from 'react-bootstrap';
import { FaBatteryHalf } from 'react-icons/fa';
import { getStatusBadgeClass, getBatteryColor } from '../../utils/helpers';

const DroneCard = ({ drone, isActive, onClick }) => {
  return (
    <div className={`drone-card glass-card ${isActive ? 'active' : ''}`} onClick={() => onClick(drone)}>
      <div className="d-flex justify-content-between align-items-start mb-2">
        <div>
          <h6 className="mb-0 text-primary-sx">{drone.name}</h6>
          <small className="text-muted-sx">{drone.id}</small>
        </div>
        <Badge className={getStatusBadgeClass(drone.status)}>{drone.status}</Badge>
      </div>
      <div className="d-flex justify-content-between align-items-center">
        <small className="text-muted-sx">
          <FaBatteryHalf style={{ color: getBatteryColor(drone.battery) }} /> {drone.battery}%
        </small>
        <small className="text-muted-sx">Alt: {drone.altitude}m</small>
        <small className="text-muted-sx">{drone.speed} km/h</small>
      </div>
      <div className="battery-indicator mt-2">
        <div className="battery-fill" style={{ width: `${drone.battery}%`, background: getBatteryColor(drone.battery) }} />
      </div>
    </div>
  );
};

export default DroneCard;
