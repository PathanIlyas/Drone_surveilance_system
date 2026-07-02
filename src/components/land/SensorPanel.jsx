import { MdPerson, MdDirectionsCar, MdGpsFixed, MdLocalFireDepartment, MdWhatshot } from 'react-icons/md';
import { GiPistolGun } from 'react-icons/gi';

const SensorPanel = ({ robot }) => {
  if (!robot) return null;

  const sensors = [
    { label: 'Human Detection', value: robot.humanDetected, icon: MdPerson, alert: robot.humanDetected > 0 },
    { label: 'Vehicle Detection', value: robot.vehicleDetected, icon: MdDirectionsCar, alert: false },
    { label: 'Weapon Detection', value: robot.weaponDetected, icon: GiPistolGun, alert: robot.weaponDetected > 0 },
    { label: 'Fire Detection', value: robot.fireDetected ? 'YES' : 'NO', icon: MdLocalFireDepartment, alert: robot.fireDetected },
    { label: 'Thermal Camera', value: robot.thermalActive ? 'ACTIVE' : 'OFF', icon: MdWhatshot, alert: false },
    { label: 'GPS', value: 'LOCKED', icon: MdGpsFixed, alert: false },
  ];

  return (
    <div className="glass-card p-3">
      <h6 className="text-primary-sx mb-3">Sensor Panel</h6>
      <div className="sensor-panel">
        {sensors.map((sensor) => {
          const Icon = sensor.icon;
          return (
            <div key={sensor.label} className={`sensor-item ${sensor.alert ? 'alert-active' : ''}`}>
              <Icon size={24} style={{ color: sensor.alert ? 'var(--sx-danger)' : 'var(--sx-accent)' }} />
              <div className="sensor-count" style={{ color: sensor.alert ? 'var(--sx-danger)' : 'var(--sx-text)' }}>
                {sensor.value}
              </div>
              <div className="sensor-label">{sensor.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SensorPanel;
