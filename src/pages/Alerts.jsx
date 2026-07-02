import { useState } from 'react';
import { motion } from 'framer-motion';
import { Nav, Tab, Badge } from 'react-bootstrap';
import Header from '../components/layout/Header';
import AlertHistory from '../components/alerts/AlertHistory';
import ThreatTable from '../components/alerts/ThreatTable';
import AlertCounter from '../components/alerts/AlertCounter';
import useAlerts from '../hooks/useAlerts';
import Button from '../components/common/Button';
import { generateSimulatedThreat } from '../utils/fakeData';
import { MdWarning } from 'react-icons/md';

const Alerts = () => {
  const { triggerAlert, getActiveAlerts, getCriticalCount } = useAlerts();
  const [tab, setTab] = useState('all');

  const simulateAlert = () => {
    triggerAlert(generateSimulatedThreat());
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Header
        title="Alert Center"
        subtitle="Threat detection & alert management"
        live
        breadcrumbs={[{ label: 'Alerts' }]}
        actions={
          <Button variant="danger" icon={MdWarning} onClick={simulateAlert}>
            Simulate Alert
          </Button>
        }
      />

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="glass-card p-3">
            <h6 className="text-primary-sx mb-3">Alert Summary</h6>
            <AlertCounter />
          </div>
        </div>
        <div className="col-md-8">
          <div className="glass-card p-3">
            <div className="d-flex gap-3 flex-wrap">
              <Badge bg="danger" className="p-2">Critical: {getCriticalCount()}</Badge>
              <Badge bg="warning" className="p-2 text-dark">Active: {getActiveAlerts().length}</Badge>
              <Badge bg="success" className="p-2">System: Online</Badge>
            </div>
            <p className="text-muted-sx mt-3 mb-0">
              Alerts are generated only when AI detects valid threats. Critical threats trigger danger alarm (2 seconds, once).
            </p>
          </div>
        </div>
      </div>

      <Tab.Container activeKey={tab} onSelect={setTab}>
        <Nav variant="pills" className="mb-3 gap-2">
          <Nav.Item><Nav.Link eventKey="all">All Alerts</Nav.Link></Nav.Item>
          <Nav.Item><Nav.Link eventKey="active">Active</Nav.Link></Nav.Item>
          <Nav.Item><Nav.Link eventKey="critical">Critical</Nav.Link></Nav.Item>
          <Nav.Item><Nav.Link eventKey="history">History</Nav.Link></Nav.Item>
        </Nav>
        <Tab.Content>
          <Tab.Pane eventKey="all">
            <div className="glass-card p-3"><ThreatTable filter="all" /></div>
          </Tab.Pane>
          <Tab.Pane eventKey="active">
            <div className="glass-card p-3"><ThreatTable filter="active" /></div>
          </Tab.Pane>
          <Tab.Pane eventKey="critical">
            <div className="glass-card p-3"><ThreatTable filter="critical" /></div>
          </Tab.Pane>
          <Tab.Pane eventKey="history">
            <div className="glass-card p-3"><AlertHistory /></div>
          </Tab.Pane>
        </Tab.Content>
      </Tab.Container>
    </motion.div>
  );
};

export default Alerts;
