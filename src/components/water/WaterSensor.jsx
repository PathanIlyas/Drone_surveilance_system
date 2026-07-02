import { FaShip, FaFish, FaOilCan, FaUserSlash } from 'react-icons/fa';
import { MdWarning, MdWaterDrop } from 'react-icons/md';

const WaterSensor = ({ boat }) => {
  if (!boat) return null;

  const sensors = [
    { label: 'Boat Detection', value: boat.boatDetected, icon: FaShip, critical: false },
    { label: 'Ship Detection', value: boat.shipDetected, icon: FaShip, critical: false },
    { label: 'Illegal Fishing', value: boat.illegalFishing, icon: FaFish, critical: boat.illegalFishing > 0 },
    { label: 'Border Intrusion', value: boat.borderIntrusion, icon: MdWarning, critical: boat.borderIntrusion > 0 },
    { label: 'Oil Spill', value: boat.oilSpill ? 'YES' : 'NO', icon: FaOilCan, critical: boat.oilSpill },
    { label: 'Water Pollution', value: boat.pollution ? 'YES' : 'NO', icon: MdWaterDrop, critical: boat.pollution },
    { label: 'Human Overboard', value: boat.overboard ? 'YES' : 'NO', icon: FaUserSlash, critical: boat.overboard },
  ];

  return (
    <div className="glass-card p-3">
      <h6 className="text-primary-sx mb-3">Marine Sensors</h6>
      <div className="marine-sensor-grid">
        {sensors.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className={`marine-sensor-item ${s.critical ? 'critical' : ''}`}>
              <Icon size={20} style={{ color: s.critical ? 'var(--sx-danger)' : 'var(--sx-secondary)' }} />
              <div className="marine-sensor-value" style={{ color: s.critical ? 'var(--sx-danger)' : undefined }}>
                {s.value}
              </div>
              <div className="marine-sensor-label">{s.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WaterSensor;
