import { drones } from '../utils/fakeData';

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

export const getDrones = async () => {
  await delay();
  return { data: drones, success: true };
};

export const getDroneById = async (id) => {
  await delay();
  const drone = drones.find((d) => d.id === id);
  return { data: drone, success: !!drone };
};

export const updateDroneStatus = async (id, status) => {
  await delay();
  const drone = drones.find((d) => d.id === id);
  if (drone) drone.status = status;
  return { data: drone, success: !!drone };
};

export const sendDroneCommand = async (id, command) => {
  await delay(500);
  const drone = drones.find((d) => d.id === id);
  if (!drone) return { success: false, message: 'Drone not found' };

  switch (command) {
    case 'return-home':
      drone.status = 'return-home';
      break;
    case 'land':
      drone.status = 'idle';
      drone.altitude = 0;
      drone.speed = 0;
      break;
    case 'patrol':
      drone.status = 'patrolling';
      break;
    default:
      break;
  }

  return { data: drone, success: true, message: `Command ${command} sent to ${drone.name}` };
};

export const getDroneTelemetry = async (id) => {
  await delay();
  const drone = drones.find((d) => d.id === id);
  if (!drone) return { success: false };
  return {
    data: {
      altitude: drone.altitude,
      speed: drone.speed,
      battery: drone.battery,
      heading: drone.heading,
      signal: drone.signal,
      lat: drone.lat,
      lng: drone.lng,
    },
    success: true,
  };
};
