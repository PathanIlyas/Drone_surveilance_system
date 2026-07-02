import { useState } from 'react';
import { motion } from 'framer-motion';
import { Form, Row, Col } from 'react-bootstrap';
import Header from '../components/layout/Header';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../hooks/useTheme';
import Button from '../components/common/Button';
import { toast } from '../utils/toast';
import { MdSave, MdDarkMode, MdLightMode } from 'react-icons/md';

const Settings = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [settings, setSettings] = useState({
    alertSound: true,
    autoScan: true,
    scanInterval: 30,
    notifications: true,
    mapDarkMode: true,
    dataRetention: 90,
  });

  const handleChange = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    localStorage.setItem('sentinel_settings', JSON.stringify(settings));
    toast.success('Settings saved successfully');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Header
        title="Settings"
        subtitle="System configuration & preferences"
        breadcrumbs={[{ label: 'Settings' }]}
        actions={
          <Button variant="primary" icon={MdSave} onClick={handleSave}>
            Save Settings
          </Button>
        }
      />

      <Row className="g-4">
        <Col lg={6}>
          <div className="glass-card p-4">
            <h6 className="text-primary-sx mb-3">User Profile</h6>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control value={user?.name || ''} readOnly />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Username</Form.Label>
              <Form.Control value={user?.username || ''} readOnly />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Role</Form.Label>
              <Form.Control value={user?.role || ''} readOnly />
            </Form.Group>
            <Form.Group>
              <Form.Label>Rank</Form.Label>
              <Form.Control value={user?.rank || ''} readOnly />
            </Form.Group>
          </div>
        </Col>

        <Col lg={6}>
          <div className="glass-card p-4">
            <h6 className="text-primary-sx mb-3">Appearance</h6>
            <div className="d-flex align-items-center justify-content-between mb-4">
              <div>
                <strong>Theme Mode</strong>
                <p className="text-muted-sx mb-0">Current: {theme === 'dark' ? 'Dark Military' : 'Light'}</p>
              </div>
              <Button variant="outline-primary" onClick={toggleTheme} icon={theme === 'dark' ? MdLightMode : MdDarkMode}>
                Toggle Theme
              </Button>
            </div>
            <Form.Check
              type="switch"
              id="mapDark"
              label="Dark Map Tiles"
              checked={settings.mapDarkMode}
              onChange={(e) => handleChange('mapDarkMode', e.target.checked)}
              className="mb-3"
            />
          </div>
        </Col>

        <Col lg={6}>
          <div className="glass-card p-4">
            <h6 className="text-primary-sx mb-3">Alert Configuration</h6>
            <Form.Check
              type="switch"
              id="alertSound"
              label="Enable Danger Alarm Sound"
              checked={settings.alertSound}
              onChange={(e) => handleChange('alertSound', e.target.checked)}
              className="mb-3"
            />
            <Form.Check
              type="switch"
              id="notifications"
              label="Push Notifications"
              checked={settings.notifications}
              onChange={(e) => handleChange('notifications', e.target.checked)}
              className="mb-3"
            />
            <Form.Check
              type="switch"
              id="autoScan"
              label="Automatic AI Scanning"
              checked={settings.autoScan}
              onChange={(e) => handleChange('autoScan', e.target.checked)}
              className="mb-3"
            />
            <Form.Group>
              <Form.Label>Scan Interval (seconds)</Form.Label>
              <Form.Control
                type="number"
                min={10}
                max={300}
                value={settings.scanInterval}
                onChange={(e) => handleChange('scanInterval', Number(e.target.value))}
              />
            </Form.Group>
          </div>
        </Col>

        <Col lg={6}>
          <div className="glass-card p-4">
            <h6 className="text-primary-sx mb-3">Data & Security</h6>
            <Form.Group className="mb-3">
              <Form.Label>Data Retention (days)</Form.Label>
              <Form.Control
                type="number"
                min={7}
                max={365}
                value={settings.dataRetention}
                onChange={(e) => handleChange('dataRetention', Number(e.target.value))}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>API Endpoint</Form.Label>
              <Form.Control value={import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'} readOnly />
            </Form.Group>
            <p className="text-muted-sx mb-0" style={{ fontSize: '0.85rem' }}>
              Connection: AES-256 Encrypted · JWT Authentication · Backend Ready
            </p>
          </div>
        </Col>
      </Row>
    </motion.div>
  );
};

export default Settings;
