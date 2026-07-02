import { motion } from 'framer-motion';
import { Row, Col, Badge } from 'react-bootstrap';
import Header from '../components/layout/Header';
import MissionChart from '../components/charts/MissionChart';
import Waypoints from '../components/maps/Waypoints';
import { missions } from '../utils/fakeData';
import { getStatusBadgeClass } from '../utils/helpers';

const MissionControl = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Header
        title="Mission Control"
        subtitle="Centralized mission planning & execution"
        live
        breadcrumbs={[{ label: 'Mission Control' }]}
      />

      <Row className="g-3 mb-4">
        <Col lg={8}>
          <div className="glass-card p-3">
            <h6 className="text-primary-sx mb-3">Active Missions</h6>
            {missions.map((mission) => (
              <div key={mission.id} className="mb-3 pb-3 border-bottom border-secondary">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <div>
                    <strong>{mission.name}</strong>
                    <span className="text-muted-sx ms-2">{mission.id}</span>
                  </div>
                  <Badge className={getStatusBadgeClass(mission.status)}>{mission.status}</Badge>
                </div>
                <div className="d-flex gap-3 mb-2">
                  <small className="text-muted-sx">Type: {mission.type}</small>
                  <small className="text-muted-sx">Zone: {mission.zone}</small>
                  <small className="text-muted-sx">ETA: {mission.eta}</small>
                </div>
                <div className="mission-progress-bar">
                  <div className="mission-progress-fill" style={{ width: `${mission.progress}%` }} />
                </div>
                <small className="text-muted-sx">{mission.progress}% complete</small>
              </div>
            ))}
          </div>
        </Col>
        <Col lg={4}>
          <div className="glass-card p-3">
            <h6 className="text-primary-sx mb-3">Mission Overview</h6>
            <MissionChart />
          </div>
        </Col>
      </Row>

      <Row className="g-3">
        <Col lg={6}>
          <h6 className="text-primary-sx mb-2">Drone Waypoints</h6>
          <Waypoints height="350px" type="drone" />
        </Col>
        <Col lg={6}>
          <h6 className="text-primary-sx mb-2">Marine Waypoints</h6>
          <Waypoints height="350px" type="marine" />
        </Col>
      </Row>
    </motion.div>
  );
};

export default MissionControl;
