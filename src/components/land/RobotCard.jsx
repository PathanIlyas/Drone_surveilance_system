import { Badge } from 'react-bootstrap';
import { getStatusBadgeClass } from '../../utils/helpers';
import { GiRobotLeg } from 'react-icons/gi';

const RobotCard = ({ robot, isActive, onClick }) => {
  return (
    <div className={`robot-card glass-card ${isActive ? 'active' : ''}`} onClick={() => onClick(robot)}>
      <div className="d-flex justify-content-between align-items-start">
        <div className="d-flex align-items-center gap-2">
          <GiRobotLeg size={24} style={{ color: 'var(--sx-accent)' }} />
          <div>
            <h6 className="mb-0">{robot.name}</h6>
            <small className="text-muted-sx">{robot.id}</small>
          </div>
        </div>
        <Badge className={getStatusBadgeClass(robot.status)}>{robot.status}</Badge>
      </div>
      <div className="d-flex justify-content-between mt-2">
        <small className="text-muted-sx">Battery: {robot.battery}%</small>
        <small className="text-muted-sx">{robot.route}</small>
      </div>
    </div>
  );
};

export default RobotCard;
