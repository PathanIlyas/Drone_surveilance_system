import BatteryChart from '../charts/BatteryChart';
import { getBatteryColor } from '../../utils/helpers';

const DroneBattery = ({ drone }) => {
  if (!drone) return null;

  return (
    <div className="glass-card p-3">
      <h6 className="text-primary-sx mb-2">Battery Status</h6>
      <BatteryChart droneId={drone.id} />
      <div className="battery-indicator mt-2">
        <div className="battery-fill" style={{ width: `${drone.battery}%`, background: getBatteryColor(drone.battery) }} />
      </div>
      <div className="d-flex justify-content-between mt-2">
        <small className="text-muted-sx">Remaining: ~{Math.round(drone.battery * 0.45)} min</small>
        <small style={{ color: getBatteryColor(drone.battery) }}>{drone.battery}%</small>
      </div>
    </div>
  );
};

export default DroneBattery;
