import { activityFeed } from '../../utils/fakeData';
import { FaShip } from 'react-icons/fa';
import { TbDrone } from 'react-icons/tb';
import { GiRobotLeg } from 'react-icons/gi';
import { MdWarning, MdGpsFixed, MdSettings } from 'react-icons/md';

const iconMap = {
  drone: TbDrone,
  land: GiRobotLeg,
  marine: FaShip,
  alert: MdWarning,
  mission: MdGpsFixed,
  system: MdSettings,
};

const colorMap = {
  drone: '#00ff88',
  land: '#ff6b35',
  marine: '#00d4ff',
  alert: '#ff3366',
  mission: '#00d4ff',
  system: '#7a9bb5',
};

const ActivityFeed = () => {
  return (
    <div className="glass-card p-3">
      <h6 className="text-primary-sx mb-3">Activity Feed</h6>
      <div className="activity-feed">
        {activityFeed.map((item) => {
          const Icon = iconMap[item.icon] || MdSettings;
          const color = colorMap[item.icon] || '#7a9bb5';
          return (
            <div key={item.id} className="activity-item">
              <div className="activity-icon" style={{ background: `${color}20`, color }}>
                <Icon />
              </div>
              <div className="flex-grow-1">
                <p className="mb-0" style={{ fontSize: '0.9rem' }}>{item.message}</p>
                <small className="text-muted-sx">{item.time}</small>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ActivityFeed;
