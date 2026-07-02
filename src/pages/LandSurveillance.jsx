import { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/layout/Header';
import RobotCard from '../components/land/RobotCard';
import RobotMap from '../components/land/RobotMap';
import PatrolStatus from '../components/land/PatrolStatus';
import SensorPanel from '../components/land/SensorPanel';
import LandCamera from '../components/land/LandCamera';
import BorderMap from '../components/maps/BorderMap';
import useRobot from '../hooks/useRobot';
import useAlerts from '../hooks/useAlerts';
import Loader from '../components/common/Loader';
import Button from '../components/common/Button';
import { MdWarning } from 'react-icons/md';

const LandSurveillance = () => {
  const { robots, loading } = useRobot();
  const { triggerAlert } = useAlerts();
  const [selected, setSelected] = useState(null);

  const activeRobot = selected || robots[0];

  const simulateThreat = () => {
    if (!activeRobot) return;
    triggerAlert({
      type: activeRobot.weaponDetected > 0 ? 'Weapon Detection' : 'Unauthorized Person',
      camera: `CAM-LAND-${activeRobot.id.split('-')[1]}`,
      location: activeRobot.route,
      confidence: 92.5,
    });
  };

  if (loading) return <Loader fullScreen message="Initializing land surveillance..." />;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Header
        title="Land Surveillance"
        subtitle="Ground robot fleet — Patrol & sensor monitoring"
        live
        breadcrumbs={[{ label: 'Land Surveillance' }]}
        actions={
          <Button variant="outline-danger" icon={MdWarning} onClick={simulateThreat}>
            Simulate Threat
          </Button>
        }
      />

      <div className="land-grid mb-4">
        <div>
          <h6 className="text-primary-sx mb-3">Robot Fleet</h6>
          {robots.map((robot) => (
            <RobotCard
              key={robot.id}
              robot={robot}
              isActive={activeRobot?.id === robot.id}
              onClick={setSelected}
            />
          ))}
        </div>
        <div>
          <RobotMap selectedRobot={activeRobot} height="350px" />
        </div>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-lg-6">
          <LandCamera robot={activeRobot} />
        </div>
        <div className="col-lg-6">
          <SensorPanel robot={activeRobot} />
        </div>
      </div>

      <div className="row g-3">
        <div className="col-lg-6">
          <PatrolStatus robot={activeRobot} />
        </div>
        <div className="col-lg-6">
          <h6 className="text-primary-sx mb-2">Border Map</h6>
          <BorderMap height="300px" />
        </div>
      </div>
    </motion.div>
  );
};

export default LandSurveillance;
