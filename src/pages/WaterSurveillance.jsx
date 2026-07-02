import { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/layout/Header';
import BoatCard from '../components/water/BoatCard';
import MarineMap from '../components/water/MarineMap';
import CoastCamera from '../components/water/CoastCamera';
import WaterSensor from '../components/water/WaterSensor';
import MarineMission from '../components/water/MarineMission';
import useMarine from '../hooks/useMarine';
import useAlerts from '../hooks/useAlerts';
import Loader from '../components/common/Loader';
import Button from '../components/common/Button';
import { MdWarning } from 'react-icons/md';

const WaterSurveillance = () => {
  const { boats, loading } = useMarine();
  const { triggerAlert } = useAlerts();
  const [selected, setSelected] = useState(null);

  const activeBoat = selected || boats[0];

  const simulateThreat = () => {
    triggerAlert({
      type: 'Boat Intrusion',
      camera: 'CAM-MAR-02',
      location: 'Marine Exclusion Zone',
      confidence: 93.8,
    });
  };

  if (loading) return <Loader fullScreen message="Initializing marine surveillance..." />;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Header
        title="Water Surveillance"
        subtitle="Coastal & marine monitoring — Border protection"
        live
        breadcrumbs={[{ label: 'Water Surveillance' }]}
        actions={
          <Button variant="outline-danger" icon={MdWarning} onClick={simulateThreat}>
            Simulate Threat
          </Button>
        }
      />

      <div className="water-grid mb-4">
        <div>
          <h6 className="text-primary-sx mb-3">Marine Fleet</h6>
          {boats.map((boat) => (
            <BoatCard
              key={boat.id}
              boat={boat}
              isActive={activeBoat?.id === boat.id}
              onClick={setSelected}
            />
          ))}
        </div>
        <div>
          <MarineMap selectedBoat={activeBoat} />
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-lg-7">
          <CoastCamera boat={activeBoat} />
        </div>
        <div className="col-lg-5">
          <WaterSensor boat={activeBoat} />
        </div>
      </div>

      <div className="row g-3">
        <div className="col-lg-6">
          <MarineMission boat={activeBoat} />
        </div>
        <div className="col-lg-6">
          <div className="glass-card p-3">
            <h6 className="text-primary-sx mb-3">Coast Monitoring Status</h6>
            <div className="status-panel">
              <div className="status-item">
                <div className="status-item-value">{boats.filter((b) => b.status === 'active').length}</div>
                <div className="status-item-label">Active Units</div>
              </div>
              <div className="status-item">
                <div className="status-item-value">{boats.reduce((s, b) => s + b.boatDetected, 0)}</div>
                <div className="status-item-label">Boats Detected</div>
              </div>
              <div className="status-item">
                <div className="status-item-value">{boats.reduce((s, b) => s + b.borderIntrusion, 0)}</div>
                <div className="status-item-label">Border Alerts</div>
              </div>
              <div className="status-item">
                <div className="status-item-value">{boats.filter((b) => b.oilSpill || b.pollution).length}</div>
                <div className="status-item-label">Env. Alerts</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default WaterSurveillance;
