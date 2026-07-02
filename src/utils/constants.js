export const APP_NAME = 'Sentinel-X';
export const APP_SUBTITLE = 'AI Unified Surveillance System';

export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/',
  LAND: '/land-surveillance',
  DRONE: '/drone-surveillance',
  WATER: '/water-surveillance',
  AI_THREAT: '/ai-threat-center',
  MISSION: '/mission-control',
  REPORTS: '/reports',
  ALERTS: '/alerts',
  SETTINGS: '/settings',
};

export const NAV_ITEMS = [
  { path: ROUTES.DASHBOARD, label: 'Dashboard', icon: 'MdDashboard' },
  { path: ROUTES.LAND, label: 'Land Surveillance', icon: 'GiRobotLeg' },
  { path: ROUTES.DRONE, label: 'Drone Surveillance', icon: 'TbDrone' },
  { path: ROUTES.WATER, label: 'Water Surveillance', icon: 'FaShip' },
  { path: ROUTES.AI_THREAT, label: 'AI Threat Center', icon: 'MdSecurity' },
  { path: ROUTES.MISSION, label: 'Mission Control', icon: 'MdGpsFixed' },
  { path: ROUTES.REPORTS, label: 'Reports', icon: 'MdAssessment' },
  { path: ROUTES.ALERTS, label: 'Alerts', icon: 'MdNotificationsActive' },
  { path: ROUTES.SETTINGS, label: 'Settings', icon: 'MdSettings' },
];

export const THREAT_TYPES = [
  'Human',
  'Gun',
  'Knife',
  'Bomb',
  'Fire',
  'Smoke',
  'Drone',
  'Boat',
  'Vehicle',
  'Unknown Object',
];

export const CRITICAL_ALARM_THREATS = [
  'Gun',
  'Bomb',
  'Fire',
  'Explosion',
  'Weapon',
  'Weapon Detection',
  'Drone Intrusion',
  'Boat Intrusion',
];

export const THREAT_ALERT_TYPES = [
  'Gun',
  'Knife',
  'Bomb',
  'Explosion',
  'Fire',
  'Unauthorized Person',
  'Restricted Zone Entry',
  'Drone Intrusion',
  'Boat Intrusion',
  'Weapon Detection',
];

export const ALARM_DURATION_MS = 2000;

export const SEVERITY = {
  CRITICAL: 'critical',
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low',
};

export const SEVERITY_COLORS = {
  critical: '#ff3366',
  high: '#ff6b35',
  medium: '#ffc107',
  low: '#00ff88',
};

export const DEMO_CREDENTIALS = {
  username: 'commander',
  password: 'sentinel2026',
};

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const MAP_DEFAULT_CENTER = [25.2048, 55.2708];
export const MAP_DEFAULT_ZOOM = 12;

export const CAMERA_MODES = ['Standard', 'Thermal', 'Night Vision', 'Target Tracking'];

export const REPORT_TYPES = [
  'Threat Report',
  'Drone Report',
  'Mission Report',
  'Battery Report',
  'Water Report',
];
