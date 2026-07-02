import { useState } from 'react';
import { motion } from 'framer-motion';
import { Row, Col, Badge, Table, ProgressBar } from 'react-bootstrap';
import Header from '../components/layout/Header';
import ThreatTable from '../components/alerts/ThreatTable';
import ThreatChart from '../components/charts/ThreatChart';
import AnalyticsChart from '../components/charts/AnalyticsChart';
import useAlerts from '../hooks/useAlerts';
import Button from '../components/common/Button';
import { aiDetections } from '../utils/fakeData';
import { generateSimulatedThreat } from '../utils/fakeData';
import { MdWarning, MdRefresh } from 'react-icons/md';

const AIThreatCenter = () => {
  const { triggerAlert } = useAlerts();
  const [scanning, setScanning] = useState(false);

  const runAIScan = () => {
    setScanning(true);
    setTimeout(() => {
      const threat = generateSimulatedThreat();
      triggerAlert(threat);
      setScanning(false);
    }, 1500);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Header
        title="AI Threat Center"
        subtitle="Machine learning detection engine — Real-time analysis"
        live
        breadcrumbs={[{ label: 'AI Threat Center' }]}
        actions={
          <Button variant="danger" icon={MdWarning} loading={scanning} onClick={runAIScan}>
            Run AI Scan
          </Button>
        }
      />

      <Row className="g-3 mb-4">
        <Col lg={4}>
          <div className="glass-card p-3 text-center">
            <h6 className="text-primary-sx">AI Model Status</h6>
            <div className="radar-container my-3">
              <div className="radar-circle" />
              <div className="radar-circle" />
              <div className="radar-circle" />
              <div className="radar-circle" />
              <div className="radar-sweep" />
            </div>
            <Badge bg="success" className="mb-2">ONLINE</Badge>
            <p className="text-muted-sx mb-2">Accuracy: 97.8%</p>
            <ProgressBar now={97.8} variant="success" style={{ height: '6px' }} />
          </div>
        </Col>
        <Col lg={8}>
          <div className="glass-card p-3">
            <h6 className="text-primary-sx mb-3">Detection Analytics</h6>
            <AnalyticsChart />
          </div>
        </Col>
      </Row>

      <Row className="g-3 mb-4">
        <Col lg={6}>
          <div className="glass-card p-3">
            <h6 className="text-primary-sx mb-3">Threat Timeline</h6>
            <ThreatChart />
          </div>
        </Col>
        <Col lg={6}>
          <div className="glass-card p-3">
            <h6 className="text-primary-sx mb-3">AI Object Detection Summary</h6>
            <Table hover variant="dark" size="sm">
              <thead>
                <tr>
                  <th>Object</th>
                  <th>Count</th>
                  <th>Accuracy</th>
                  <th>Last Seen</th>
                </tr>
              </thead>
              <tbody>
                {aiDetections.map((d) => (
                  <tr key={d.id}>
                    <td><strong>{d.object}</strong></td>
                    <td>{d.count}</td>
                    <td>{d.accuracy}%</td>
                    <td>{d.lastSeen}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </Col>
      </Row>

      <div className="glass-card p-3">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h6 className="text-primary-sx mb-0">All Threat Records</h6>
          <Button variant="outline-primary" size="sm" icon={MdRefresh} onClick={runAIScan}>
            Scan Now
          </Button>
        </div>
        <ThreatTable />
      </div>
    </motion.div>
  );
};

export default AIThreatCenter;
