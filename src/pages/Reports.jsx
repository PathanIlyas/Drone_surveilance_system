import { useState } from 'react';
import { motion } from 'framer-motion';
import { Row, Col, Nav, Tab } from 'react-bootstrap';
import Header from '../components/layout/Header';
import ThreatTable from '../components/alerts/ThreatTable';
import DroneChart from '../components/charts/DroneChart';
import MissionChart from '../components/charts/MissionChart';
import ThreatChart from '../components/charts/ThreatChart';
import { reports } from '../utils/fakeData';
import { REPORT_TYPES } from '../utils/constants';
import { downloadJSON } from '../utils/helpers';
import Button from '../components/common/Button';
import { MdDownload } from 'react-icons/md';

const Reports = () => {
  const [activeTab, setActiveTab] = useState('Threat Report');

  const handleExport = () => {
    downloadJSON({ report: activeTab, data: reports, generated: new Date().toISOString() }, `${activeTab.replace(/\s/g, '_')}.json`);
  };

  const reportContent = {
    'Threat Report': (
      <>
        <Row className="g-3 mb-4">
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value">{reports.threat.total}</div><div className="stat-label">Total Threats</div></div></Col>
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value" style={{ color: '#00ff88' }}>{reports.threat.resolved}</div><div className="stat-label">Resolved</div></div></Col>
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value" style={{ color: '#ff3366' }}>{reports.threat.active}</div><div className="stat-label">Active</div></div></Col>
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value" style={{ color: '#ffc107' }}>{reports.threat.avgConfidence}%</div><div className="stat-label">Avg Confidence</div></div></Col>
        </Row>
        <div className="glass-card p-3 mb-3"><ThreatChart /></div>
        <div className="glass-card p-3"><ThreatTable /></div>
      </>
    ),
    'Drone Report': (
      <>
        <Row className="g-3 mb-4">
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value">{reports.drone.totalFlights}</div><div className="stat-label">Total Flights</div></div></Col>
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value">{reports.drone.totalHours}h</div><div className="stat-label">Flight Hours</div></div></Col>
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value">{reports.drone.avgBattery}%</div><div className="stat-label">Avg Battery</div></div></Col>
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value" style={{ color: '#ff3366' }}>{reports.drone.incidents}</div><div className="stat-label">Incidents</div></div></Col>
        </Row>
        <div className="glass-card p-3"><DroneChart /></div>
      </>
    ),
    'Mission Report': (
      <>
        <Row className="g-3 mb-4">
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value">{reports.mission.total}</div><div className="stat-label">Total Missions</div></div></Col>
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value" style={{ color: '#00ff88' }}>{reports.mission.completed}</div><div className="stat-label">Completed</div></div></Col>
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value" style={{ color: '#00d4ff' }}>{reports.mission.active}</div><div className="stat-label">Active</div></div></Col>
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value" style={{ color: '#ff3366' }}>{reports.mission.failed}</div><div className="stat-label">Failed</div></div></Col>
        </Row>
        <div className="glass-card p-3"><MissionChart /></div>
      </>
    ),
    'Battery Report': (
      <>
        <Row className="g-3 mb-4">
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value">{reports.battery.avgLevel}%</div><div className="stat-label">Average Level</div></div></Col>
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value" style={{ color: '#ff3366' }}>{reports.battery.criticalUnits}</div><div className="stat-label">Critical Units</div></div></Col>
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value" style={{ color: '#ffc107' }}>{reports.battery.chargingUnits}</div><div className="stat-label">Charging</div></div></Col>
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value" style={{ color: '#00ff88' }}>{reports.battery.healthyUnits}</div><div className="stat-label">Healthy Units</div></div></Col>
        </Row>
        <div className="glass-card p-3"><DroneChart /></div>
      </>
    ),
    'Water Report': (
      <>
        <Row className="g-3 mb-4">
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value">{reports.water.incidents}</div><div className="stat-label">Total Incidents</div></div></Col>
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value" style={{ color: '#ff3366' }}>{reports.water.borderIntrusions}</div><div className="stat-label">Border Intrusions</div></div></Col>
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value" style={{ color: '#ffc107' }}>{reports.water.pollutionEvents}</div><div className="stat-label">Pollution Events</div></div></Col>
          <Col md={3}><div className="glass-card p-3 text-center"><div className="stat-value" style={{ color: '#ff6b35' }}>{reports.water.overboardEvents}</div><div className="stat-label">Overboard Events</div></div></Col>
        </Row>
        <div className="glass-card p-3">
          <h6 className="text-primary-sx mb-3">Water Incidents Trend</h6>
          <ThreatChart />
        </div>
      </>
    ),
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Header
        title="Reports"
        subtitle="Intelligence & operational reporting"
        breadcrumbs={[{ label: 'Reports' }]}
        actions={
          <Button variant="outline-primary" icon={MdDownload} onClick={handleExport}>
            Export JSON
          </Button>
        }
      />

      <Tab.Container activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
        <Nav variant="pills" className="mb-4 flex-wrap gap-2">
          {REPORT_TYPES.map((type) => (
            <Nav.Item key={type}>
              <Nav.Link eventKey={type} className="text-muted-sx">{type}</Nav.Link>
            </Nav.Item>
          ))}
        </Nav>
        <Tab.Content>
          {REPORT_TYPES.map((type) => (
            <Tab.Pane key={type} eventKey={type}>
              {reportContent[type]}
            </Tab.Pane>
          ))}
        </Tab.Content>
      </Tab.Container>
    </motion.div>
  );
};

export default Reports;
