import { MdHome, MdGpsFixed, MdFlightLand, MdLocationOn, MdBlock } from 'react-icons/md';
import { FaRoute } from 'react-icons/fa';

const DroneControls = ({ drone, onCommand }) => {
  if (!drone) return null;

  const controls = [
    { id: 'return-home', label: 'Return Home', icon: MdHome },
    { id: 'patrol', label: 'Patrol', icon: FaRoute },
    { id: 'waypoint', label: 'Waypoint', icon: MdLocationOn },
    { id: 'no-fly', label: 'No Fly Zone', icon: MdBlock, danger: true },
    { id: 'land', label: 'Land', icon: MdFlightLand },
    { id: 'track', label: 'Track Target', icon: MdGpsFixed },
  ];

  return (
    <div className="glass-card p-3">
      <h6 className="text-primary-sx mb-3">Drone Controls</h6>
      <div className="drone-controls">
        {controls.map((ctrl) => {
          const Icon = ctrl.icon;
          return (
            <button
              key={ctrl.id}
              className={`drone-control-btn ${ctrl.danger ? 'danger' : ''}`}
              onClick={() => onCommand?.(drone.id, ctrl.id)}
            >
              <Icon size={20} />
              {ctrl.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default DroneControls;
