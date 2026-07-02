import { createBrowserRouter, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import LandSurveillance from './pages/LandSurveillance';
import DroneSurveillance from './pages/DroneSurveillance';
import WaterSurveillance from './pages/WaterSurveillance';
import AIThreatCenter from './pages/AIThreatCenter';
import MissionControl from './pages/MissionControl';
import Reports from './pages/Reports';
import Alerts from './pages/Alerts';
import Settings from './pages/Settings';
import Login from './pages/Login';
import { ROUTES } from './utils/constants';
import { useAuth } from './context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  if (!isAuthenticated) return <Navigate to={ROUTES.LOGIN} replace />;
  return children;
};

const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  if (isAuthenticated) return <Navigate to={ROUTES.DASHBOARD} replace />;
  return children;
};

export const router = createBrowserRouter([
  {
    path: ROUTES.LOGIN,
    element: (
      <PublicRoute>
        <Login />
      </PublicRoute>
    ),
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'land-surveillance', element: <LandSurveillance /> },
      { path: 'drone-surveillance', element: <DroneSurveillance /> },
      { path: 'water-surveillance', element: <WaterSurveillance /> },
      { path: 'ai-threat-center', element: <AIThreatCenter /> },
      { path: 'mission-control', element: <MissionControl /> },
      { path: 'reports', element: <Reports /> },
      { path: 'alerts', element: <Alerts /> },
      { path: 'settings', element: <Settings /> },
    ],
  },
  { path: '*', element: <Navigate to={ROUTES.DASHBOARD} replace /> },
]);

export default router;
