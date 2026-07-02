import { threatHistory, generateSimulatedThreat } from '../utils/fakeData';
import { THREAT_ALERT_TYPES } from '../utils/constants';

const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

let alertsStore = [...threatHistory];

export const getAlerts = async () => {
  await delay();
  return { data: alertsStore, success: true };
};

export const getAlertById = async (id) => {
  await delay();
  const alert = alertsStore.find((a) => a.id === id);
  return { data: alert, success: !!alert };
};

export const dismissAlert = async (id) => {
  await delay();
  const alert = alertsStore.find((a) => a.id === id);
  if (alert) alert.status = 'resolved';
  return { data: alert, success: !!alert };
};

export const createThreatAlert = async (threatData) => {
  await delay(100);
  if (!THREAT_ALERT_TYPES.some((t) => threatData.type.includes(t) || t.includes(threatData.type))) {
    return { success: false, message: 'Not a valid threat type' };
  }
  alertsStore = [threatData, ...alertsStore];
  return { data: threatData, success: true };
};

export const simulateThreatDetection = async () => {
  const threat = generateSimulatedThreat();
  return createThreatAlert(threat);
};

export const getActiveAlerts = async () => {
  await delay();
  return {
    data: alertsStore.filter((a) => a.status === 'active' || a.status === 'investigating'),
    success: true,
  };
};

export const getAlertStats = async () => {
  await delay();
  return {
    data: {
      total: alertsStore.length,
      active: alertsStore.filter((a) => a.status === 'active').length,
      critical: alertsStore.filter((a) => a.severity === 'critical').length,
      resolved: alertsStore.filter((a) => a.status === 'resolved').length,
    },
    success: true,
  };
};
