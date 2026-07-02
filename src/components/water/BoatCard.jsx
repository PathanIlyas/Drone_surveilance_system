import { Badge } from 'react-bootstrap';
import { FaShip } from 'react-icons/fa';
import { getStatusBadgeClass } from '../../utils/helpers';

const BoatCard = ({ boat, isActive, onClick }) => {
  return (
    <div className={`boat-card glass-card ${isActive ? 'active' : ''}`} onClick={() => onClick(boat)}>
      <div className="d-flex justify-content-between align-items-start">
        <div className="d-flex align-items-center gap-2">
          <FaShip size={22} style={{ color: 'var(--sx-secondary)' }} />
          <div>
            <h6 className="mb-0">{boat.name}</h6>
            <small className="text-muted-sx">{boat.id}</small>
          </div>
        </div>
        <Badge className={getStatusBadgeClass(boat.status)}>{boat.status}</Badge>
      </div>
      <div className="mt-2">
        <div className="d-flex justify-content-between mb-1">
          <small className="text-muted-sx">Fuel: {boat.fuel}%</small>
          <small className="text-muted-sx">{boat.mission}</small>
        </div>
        <div className="fuel-indicator">
          <div className="fuel-fill" style={{ width: `${boat.fuel}%` }} />
        </div>
      </div>
    </div>
  );
};

export default BoatCard;
