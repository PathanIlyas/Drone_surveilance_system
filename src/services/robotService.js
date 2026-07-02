import { robots } from '../utils/fakeData';

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

export const getRobots = async () => {
  await delay();
  return { data: robots, success: true };
};

export const getRobotById = async (id) => {
  await delay();
  const robot = robots.find((r) => r.id === id);
  return { data: robot, success: !!robot };
};

export const updateRobotStatus = async (id, status) => {
  await delay();
  const robot = robots.find((r) => r.id === id);
  if (robot) robot.status = status;
  return { data: robot, success: !!robot };
};

export const getRobotSensors = async (id) => {
  await delay();
  const robot = robots.find((r) => r.id === id);
  if (!robot) return { success: false };
  return {
    data: {
      humanDetected: robot.humanDetected,
      vehicleDetected: robot.vehicleDetected,
      weaponDetected: robot.weaponDetected,
      fireDetected: robot.fireDetected,
      thermalActive: robot.thermalActive,
    },
    success: true,
  };
};
