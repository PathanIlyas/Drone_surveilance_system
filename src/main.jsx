import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './assets/css/global.css';
import './assets/css/dashboard.css';
import './assets/css/drone.css';
import './assets/css/land.css';
import './assets/css/water.css';
import './assets/css/alerts.css';
import './assets/css/responsive.css';
import './assets/css/animation.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
