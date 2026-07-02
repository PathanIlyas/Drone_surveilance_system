import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Alert } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { APP_NAME, APP_SUBTITLE, DEMO_CREDENTIALS, ROUTES } from '../utils/constants';
import Button from '../components/common/Button';
import { MdLock, MdPerson, MdSecurity } from 'react-icons/md';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await login(username, password);
    setLoading(false);
    if (result.success) {
      navigate(ROUTES.DASHBOARD);
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="login-page grid-bg">
      <motion.div
        className="login-container glass-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="login-header text-center mb-4">
          <img src="/icons/shield.svg" alt="Sentinel-X" width="64" height="64" className="mb-3" />
          <h2 className="text-primary-sx mb-1">{APP_NAME}</h2>
          <p className="text-muted-sx">{APP_SUBTITLE}</p>
        </div>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label><MdPerson className="me-1" /> Username</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </Form.Group>
          <Form.Group className="mb-4">
            <Form.Label><MdLock className="me-1" /> Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </Form.Group>
          <Button type="submit" variant="primary" className="w-100" loading={loading} icon={MdSecurity}>
            Secure Login
          </Button>
        </Form>

        <div className="login-demo mt-4 text-center">
          <small className="text-muted-sx">
            Demo: {DEMO_CREDENTIALS.username} / {DEMO_CREDENTIALS.password}
          </small>
        </div>

        <div className="radar-container mt-4">
          <div className="radar-circle" />
          <div className="radar-circle" />
          <div className="radar-circle" />
          <div className="radar-circle" />
          <div className="radar-sweep" />
        </div>
      </motion.div>

      <style>{`
        .login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }
        .login-container {
          width: 100%;
          max-width: 420px;
          padding: 2.5rem;
        }
      `}</style>
    </div>
  );
};

export default Login;
