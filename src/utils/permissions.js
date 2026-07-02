export const PERMISSIONS = {
  VIEW_DASHBOARD: 'view:dashboard',
  VIEW_LAND: 'view:land',
  VIEW_DRONE: 'view:drone',
  VIEW_WATER: 'view:water',
  VIEW_THREATS: 'view:threats',
  VIEW_MISSIONS: 'view:missions',
  VIEW_REPORTS: 'view:reports',
  VIEW_ALERTS: 'view:alerts',
  MANAGE_SETTINGS: 'manage:settings',
  CONTROL_DRONES: 'control:drones',
  CONTROL_ROBOTS: 'control:robots',
  CONTROL_MARINE: 'control:marine',
  DISMISS_ALERTS: 'dismiss:alerts',
};

export const ROLE_PERMISSIONS = {
  commander: Object.values(PERMISSIONS),
  operator: [
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.VIEW_LAND,
    PERMISSIONS.VIEW_DRONE,
    PERMISSIONS.VIEW_WATER,
    PERMISSIONS.VIEW_THREATS,
    PERMISSIONS.VIEW_MISSIONS,
    PERMISSIONS.VIEW_ALERTS,
    PERMISSIONS.CONTROL_DRONES,
    PERMISSIONS.CONTROL_ROBOTS,
    PERMISSIONS.DISMISS_ALERTS,
  ],
  analyst: [
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.VIEW_THREATS,
    PERMISSIONS.VIEW_REPORTS,
    PERMISSIONS.VIEW_ALERTS,
  ],
  viewer: [
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.VIEW_LAND,
    PERMISSIONS.VIEW_DRONE,
    PERMISSIONS.VIEW_WATER,
    PERMISSIONS.VIEW_ALERTS,
  ],
};

export const hasPermission = (role, permission) => {
  const permissions = ROLE_PERMISSIONS[role] || ROLE_PERMISSIONS.viewer;
  return permissions.includes(permission);
};

export const getRoleLabel = (role) => {
  const labels = {
    commander: 'Commander',
    operator: 'Operator',
    analyst: 'Analyst',
    viewer: 'Viewer',
  };
  return labels[role] || 'Viewer';
};
