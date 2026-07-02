import { generateId, randomInRange } from './helpers';

export const dashboardStats = {
  activeDrones: 8,
  activeRobots: 12,
  activeBoats: 5,
  totalThreats: 47,
  criticalAlerts: 3,
  missionsActive: 6,
  coveragePercent: 94.2,
  aiAccuracy: 97.8,
};

export const weatherData = {
  location: 'Sector Alpha-7',
  temperature: 32,
  humidity: 58,
  windSpeed: 14,
  visibility: 8.5,
  condition: 'Clear',
  pressure: 1013,
};

export const missions = [
  { id: 'MSN-001', name: 'Operation Night Hawk', type: 'Drone', status: 'active', progress: 72, zone: 'Sector A', eta: '02:45:00' },
  { id: 'MSN-002', name: 'Coastal Watch Delta', type: 'Marine', status: 'active', progress: 45, zone: 'Coast Line 3', eta: '04:12:00' },
  { id: 'MSN-003', name: 'Perimeter Sweep Bravo', type: 'Land', status: 'active', progress: 88, zone: 'Border Zone B', eta: '00:38:00' },
  { id: 'MSN-004', name: 'Thermal Recon Echo', type: 'Drone', status: 'pending', progress: 15, zone: 'Sector C', eta: '06:00:00' },
  { id: 'MSN-005', name: 'Harbor Security Foxtrot', type: 'Marine', status: 'completed', progress: 100, zone: 'Harbor 2', eta: 'Complete' },
  { id: 'MSN-006', name: 'Desert Patrol Gamma', type: 'Land', status: 'active', progress: 56, zone: 'Desert Zone D', eta: '03:20:00' },
];

export const drones = [
  { id: 'DRN-001', name: 'Falcon Alpha', status: 'active', battery: 87, altitude: 145, speed: 42, lat: 25.2148, lng: 55.2808, mission: 'MSN-001', camera: 'Thermal', signal: 98, heading: 245, targetLocked: true },
  { id: 'DRN-002', name: 'Falcon Beta', status: 'patrolling', battery: 72, altitude: 120, speed: 38, lat: 25.1948, lng: 55.2608, mission: 'MSN-004', camera: 'Night Vision', signal: 94, heading: 180, targetLocked: false },
  { id: 'DRN-003', name: 'Eagle One', status: 'return-home', battery: 24, altitude: 85, speed: 55, lat: 25.2248, lng: 55.2908, mission: 'MSN-001', camera: 'Standard', signal: 88, heading: 90, targetLocked: false },
  { id: 'DRN-004', name: 'Eagle Two', status: 'idle', battery: 100, altitude: 0, speed: 0, lat: 25.1848, lng: 55.2508, mission: 'Standby', camera: 'Standard', signal: 100, heading: 0, targetLocked: false },
  { id: 'DRN-005', name: 'Hawk Prime', status: 'active', battery: 65, altitude: 200, speed: 48, lat: 25.2348, lng: 55.3008, mission: 'MSN-001', camera: 'Target Tracking', signal: 96, heading: 315, targetLocked: true },
  { id: 'DRN-006', name: 'Raven X', status: 'charging', battery: 45, altitude: 0, speed: 0, lat: 25.1748, lng: 55.2408, mission: 'Standby', camera: 'Thermal', signal: 100, heading: 0, targetLocked: false },
];

export const robots = [
  { id: 'RBT-001', name: 'Sentinel Ground-1', status: 'patrolling', battery: 78, lat: 25.2048, lng: 55.2708, route: 'Route Alpha', humanDetected: 2, vehicleDetected: 5, weaponDetected: 0, fireDetected: false, thermalActive: true },
  { id: 'RBT-002', name: 'Sentinel Ground-2', status: 'active', battery: 91, lat: 25.1948, lng: 55.2608, route: 'Route Bravo', humanDetected: 0, vehicleDetected: 3, weaponDetected: 1, fireDetected: false, thermalActive: true },
  { id: 'RBT-003', name: 'Guardian Unit-3', status: 'active', battery: 66, lat: 25.2148, lng: 55.2808, route: 'Route Charlie', humanDetected: 1, vehicleDetected: 2, weaponDetected: 0, fireDetected: true, thermalActive: false },
  { id: 'RBT-004', name: 'Guardian Unit-4', status: 'idle', battery: 100, lat: 25.1848, lng: 55.2508, route: 'Standby', humanDetected: 0, vehicleDetected: 0, weaponDetected: 0, fireDetected: false, thermalActive: false },
  { id: 'RBT-005', name: 'Titan Patrol-5', status: 'patrolling', battery: 55, lat: 25.2248, lng: 55.2908, route: 'Route Delta', humanDetected: 3, vehicleDetected: 8, weaponDetected: 0, fireDetected: false, thermalActive: true },
];

export const boats = [
  { id: 'MRN-001', name: 'Coast Guard Alpha', status: 'active', fuel: 82, lat: 25.1548, lng: 55.3208, mission: 'MSN-002', boatDetected: 4, shipDetected: 2, illegalFishing: 1, borderIntrusion: 0, oilSpill: false, pollution: false, overboard: false },
  { id: 'MRN-002', name: 'Coast Guard Beta', status: 'patrolling', fuel: 67, lat: 25.1448, lng: 55.3108, mission: 'MSN-005', boatDetected: 2, shipDetected: 1, illegalFishing: 0, borderIntrusion: 1, oilSpill: false, pollution: true, overboard: false },
  { id: 'MRN-003', name: 'Marine Sentinel-1', status: 'active', fuel: 91, lat: 25.1648, lng: 55.3308, mission: 'MSN-002', boatDetected: 6, shipDetected: 3, illegalFishing: 2, borderIntrusion: 0, oilSpill: true, pollution: false, overboard: true },
  { id: 'MRN-004', name: 'Marine Sentinel-2', status: 'idle', fuel: 100, lat: 25.1348, lng: 55.3008, mission: 'Standby', boatDetected: 0, shipDetected: 0, illegalFishing: 0, borderIntrusion: 0, oilSpill: false, pollution: false, overboard: false },
];

export const restrictedZones = [
  { id: 'RZ-001', name: 'No-Fly Zone Alpha', type: 'air', center: [25.21, 55.28], radius: 800, color: '#ff3366' },
  { id: 'RZ-002', name: 'Restricted Border B', type: 'land', center: [25.19, 55.26], radius: 1200, color: '#ff6b35' },
  { id: 'RZ-003', name: 'Marine Exclusion Zone', type: 'water', center: [25.15, 55.32], radius: 1500, color: '#ffc107' },
];

export const waypoints = [
  { id: 'WP-001', name: 'Checkpoint Alpha', lat: 25.2048, lng: 55.2708, type: 'drone' },
  { id: 'WP-002', name: 'Patrol Node Bravo', lat: 25.1948, lng: 55.2608, type: 'land' },
  { id: 'WP-003', name: 'Coast Marker Charlie', lat: 25.1548, lng: 55.3208, type: 'marine' },
  { id: 'WP-004', name: 'Surveillance Point Delta', lat: 25.2248, lng: 55.2908, type: 'drone' },
];

export const threatHistory = [
  { id: 'THR-001', type: 'Gun', camera: 'CAM-LAND-02', location: 'Border Zone B', time: '2026-07-01T08:14:22', confidence: 96.4, severity: 'critical', status: 'active' },
  { id: 'THR-002', type: 'Drone Intrusion', camera: 'CAM-AIR-01', location: 'No-Fly Zone Alpha', time: '2026-07-01T07:52:10', confidence: 91.2, severity: 'critical', status: 'investigating' },
  { id: 'THR-003', type: 'Fire', camera: 'CAM-LAND-03', location: 'Sector C Perimeter', time: '2026-07-01T07:30:45', confidence: 98.7, severity: 'critical', status: 'resolved' },
  { id: 'THR-004', type: 'Unauthorized Person', camera: 'CAM-LAND-01', location: 'Restricted Zone Entry', time: '2026-07-01T06:45:18', confidence: 88.3, severity: 'high', status: 'active' },
  { id: 'THR-005', type: 'Boat Intrusion', camera: 'CAM-MAR-02', location: 'Marine Exclusion Zone', time: '2026-07-01T06:12:33', confidence: 94.1, severity: 'critical', status: 'investigating' },
  { id: 'THR-006', type: 'Knife', camera: 'CAM-LAND-05', location: 'Route Delta', time: '2026-07-01T05:58:07', confidence: 85.6, severity: 'high', status: 'resolved' },
  { id: 'THR-007', type: 'Bomb', camera: 'CAM-LAND-02', location: 'Sector A Checkpoint', time: '2026-07-01T04:22:51', confidence: 99.1, severity: 'critical', status: 'resolved' },
  { id: 'THR-008', type: 'Restricted Zone Entry', camera: 'CAM-AIR-03', location: 'No-Fly Zone Alpha', time: '2026-07-01T03:15:44', confidence: 92.8, severity: 'high', status: 'resolved' },
];

export const activityFeed = [
  { id: 1, type: 'drone', message: 'Falcon Alpha completed waypoint WP-001', time: '08:45:12', icon: 'drone' },
  { id: 2, type: 'alert', message: 'Weapon detection flagged on Sentinel Ground-2', time: '08:42:30', icon: 'alert' },
  { id: 3, type: 'marine', message: 'Coast Guard Alpha detected illegal fishing activity', time: '08:38:15', icon: 'marine' },
  { id: 4, type: 'land', message: 'Guardian Unit-3 fire detection activated', time: '08:35:00', icon: 'land' },
  { id: 5, type: 'mission', message: 'Operation Night Hawk progress updated to 72%', time: '08:30:22', icon: 'mission' },
  { id: 6, type: 'system', message: 'AI model accuracy recalibrated to 97.8%', time: '08:25:10', icon: 'system' },
  { id: 7, type: 'drone', message: 'Eagle One initiated return-home protocol', time: '08:20:45', icon: 'drone' },
  { id: 8, type: 'alert', message: 'Boat intrusion detected in Marine Exclusion Zone', time: '08:15:33', icon: 'alert' },
];

export const chartData = {
  threatsByHour: [3, 5, 2, 8, 12, 6, 4, 9, 7, 11, 5, 3],
  droneBattery: [87, 72, 24, 100, 65, 45, 91, 78],
  missionProgress: [72, 45, 88, 15, 100, 56],
  analyticsCategories: ['Human', 'Vehicle', 'Weapon', 'Fire', 'Drone', 'Marine'],
  analyticsValues: [142, 89, 23, 12, 34, 18],
  threatTrend: [12, 18, 15, 22, 19, 25, 17, 14, 20, 16, 13, 21],
  waterIncidents: [4, 2, 1, 3, 0, 2, 5, 1],
};

export const aiDetections = [
  { id: 'AI-001', object: 'Human', count: 142, accuracy: 98.2, lastSeen: '08:44:00', camera: 'CAM-LAND-01' },
  { id: 'AI-002', object: 'Gun', count: 8, accuracy: 96.4, lastSeen: '08:14:22', camera: 'CAM-LAND-02' },
  { id: 'AI-003', object: 'Knife', count: 12, accuracy: 91.7, lastSeen: '05:58:07', camera: 'CAM-LAND-05' },
  { id: 'AI-004', object: 'Bomb', count: 2, accuracy: 99.1, lastSeen: '04:22:51', camera: 'CAM-LAND-02' },
  { id: 'AI-005', object: 'Fire', count: 5, accuracy: 98.7, lastSeen: '07:30:45', camera: 'CAM-LAND-03' },
  { id: 'AI-006', object: 'Smoke', count: 9, accuracy: 94.3, lastSeen: '06:12:00', camera: 'CAM-LAND-04' },
  { id: 'AI-007', object: 'Drone', count: 34, accuracy: 97.5, lastSeen: '07:52:10', camera: 'CAM-AIR-01' },
  { id: 'AI-008', object: 'Boat', count: 18, accuracy: 95.8, lastSeen: '06:12:33', camera: 'CAM-MAR-02' },
  { id: 'AI-009', object: 'Vehicle', count: 89, accuracy: 96.9, lastSeen: '08:40:00', camera: 'CAM-LAND-01' },
  { id: 'AI-010', object: 'Unknown Object', count: 7, accuracy: 72.4, lastSeen: '03:45:00', camera: 'CAM-AIR-02' },
];

export const reports = {
  threat: { title: 'Threat Report', total: 47, resolved: 38, active: 9, avgConfidence: 93.2 },
  drone: { title: 'Drone Report', totalFlights: 156, totalHours: 892, avgBattery: 74.5, incidents: 3 },
  mission: { title: 'Mission Report', total: 24, completed: 18, active: 4, failed: 2 },
  battery: { title: 'Battery Report', avgLevel: 74.5, criticalUnits: 2, chargingUnits: 3, healthyUnits: 18 },
  water: { title: 'Water Report', incidents: 12, borderIntrusions: 3, pollutionEvents: 2, overboardEvents: 1 },
};

export const borderCoordinates = [
  [25.17, 55.24],
  [25.17, 55.34],
  [25.24, 55.34],
  [25.24, 55.24],
  [25.17, 55.24],
];

export const generateSimulatedThreat = () => {
  const types = ['Gun', 'Knife', 'Bomb', 'Fire', 'Unauthorized Person', 'Restricted Zone Entry', 'Drone Intrusion', 'Boat Intrusion', 'Weapon Detection', 'Explosion'];
  const cameras = ['CAM-LAND-01', 'CAM-LAND-02', 'CAM-AIR-01', 'CAM-MAR-02', 'CAM-LAND-05'];
  const locations = ['Border Zone B', 'No-Fly Zone Alpha', 'Sector C Perimeter', 'Marine Exclusion Zone', 'Route Delta'];
  const type = types[randomInRange(0, types.length - 1)];

  return {
    id: generateId('THR'),
    type,
    camera: cameras[randomInRange(0, cameras.length - 1)],
    location: locations[randomInRange(0, locations.length - 1)],
    time: new Date().toISOString(),
    confidence: randomInRange(82, 99) + Math.random(),
    severity: type.includes('Gun') || type.includes('Bomb') || type.includes('Fire') ? 'critical' : 'high',
    status: 'active',
  };
};

export const patrolRoutes = {
  'Route Alpha': [[25.2048, 55.2708], [25.2148, 55.2808], [25.2248, 55.2708], [25.2148, 55.2608], [25.2048, 55.2708]],
  'Route Bravo': [[25.1948, 55.2608], [25.1848, 55.2708], [25.1948, 55.2808], [25.2048, 55.2708]],
  'Route Charlie': [[25.2148, 55.2808], [25.2248, 55.2908], [25.2148, 55.3008]],
  'Route Delta': [[25.2248, 55.2908], [25.2348, 55.2808], [25.2248, 55.2708], [25.2148, 55.2808]],
};
