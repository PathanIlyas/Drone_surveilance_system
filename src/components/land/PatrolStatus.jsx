import { patrolRoutes } from '../../utils/fakeData';
import { MdCheckCircle } from 'react-icons/md';

const PatrolStatus = ({ robot }) => {
  if (!robot) return null;

  const route = patrolRoutes[robot.route];

  return (
    <div className="glass-card p-3 patrol-status">
      <h6 className="text-primary-sx mb-3">Patrol Route</h6>
      <div className="patrol-route-name">{robot.route}</div>
      {route ? (
        route.map((point, i) => (
          <div key={i} className="patrol-checkpoint">
            <MdCheckCircle style={{ color: i < route.length - 1 ? 'var(--sx-accent)' : 'var(--sx-text-dim)' }} />
            Checkpoint {i + 1}: {point[0].toFixed(4)}, {point[1].toFixed(4)}
          </div>
        ))
      ) : (
        <p className="text-muted-sx">No active patrol route</p>
      )}
    </div>
  );
};

export default PatrolStatus;
