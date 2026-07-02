import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from '../utils/toast';
import Header from '../components/layout/Header';
import DroneCard from '../components/drone/DroneCard';
import DroneMap from '../components/drone/DroneMap';
import DroneTelemetry from '../components/drone/DroneTelemetry';
import DroneCamera from '../components/drone/DroneCamera';
import DroneBattery from '../components/drone/DroneBattery';
import DroneMission from '../components/drone/DroneMission';
import DroneControls from '../components/drone/DroneControls';
import DroneChart from '../components/charts/DroneChart';
import RestrictedZone from '../components/maps/RestrictedZone';
import useDrone from '../hooks/useDrone';
import useAlerts from '../hooks/useAlerts';
import Loader from '../components/common/Loader';
import Button from '../components/common/Button';
import { MdWarning } from 'react-icons/md';

const DroneSurveillance = () => {
  const { drones, loading, sendCommand } = useDrone();
  const { triggerAlert } = useAlerts();
  const [selected, setSelected] = useState(null);

  const activeDrone = selected || drones[0];

  const handleCommand = async (id, command) => {
    const response = await sendCommand(id, command);
    if (response.success) {
      toast.success(response.message || 'Command executed');
    }
  };

  const simulateThreat = () => {
    triggerAlert({
      type: 'Drone Intrusion',
      camera: 'CAM-AIR-01',
      location: 'No-Fly Zone Alpha',
      confidence: 94.7,
    });
  };

  if (loading) return <Loader fullScreen message="Connecting to drone fleet..." />;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Header
        title="Drone Surveillance"
        subtitle="Aerial fleet monitoring — Live feeds & telemetry"
        live
        breadcrumbs={[{ label: 'Drone Surveillance' }]}
        actions={
          <Button variant="outline-danger" icon={MdWarning} onClick={simulateThreat}>
            Simulate Threat
          </Button>
        }
      />

      <div className="row g-3 mb-4">
        <div className="col-lg-3">
          <h6 className="text-primary-sx mb-3">Drone Fleet</h6>
          {drones.map((drone) => (
            <DroneCard
              key={drone.id}
              drone={drone}
              isActive={activeDrone?.id === drone.id}
              onClick={setSelected}
            />
          ))}
        </div>
        <div className="col-lg-9">
          <DroneCamera drone={activeDrone} />
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-lg-8">
          <DroneMap selectedDrone={activeDrone} />
        </div>
        <div className="col-lg-4">
          <DroneTelemetry drone={activeDrone} />
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-lg-3">
          <DroneBattery drone={activeDrone} />
        </div>
        <div className="col-lg-3">
          <DroneMission drone={activeDrone} />
        </div>
        <div className="col-lg-6">
          <DroneControls drone={activeDrone} onCommand={handleCommand} />
        </div>
      </div>

      <div className="row g-3">
        <div className="col-lg-6">
          <div className="glass-card p-3">
            <h6 className="text-primary-sx mb-3">Fleet Battery Overview</h6>
            <DroneChart />
          </div>
        </div>
        <div className="col-lg-6">
          <h6 className="text-primary-sx mb-2">No-Fly Zones</h6>
          <RestrictedZone height="300px" />
        </div>
      </div>
    </motion.div>
  );
};

export default DroneSurveillance;
