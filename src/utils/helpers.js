export const formatTime = (date = new Date()) => {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(date);
};

export const formatDate = (date = new Date()) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  }).format(date);
};

export const formatDateTime = (date = new Date()) => {
  return `${formatDate(date)} ${formatTime(date)}`;
};

export const formatPercent = (value, decimals = 1) => {
  return `${Number(value).toFixed(decimals)}%`;
};

export const formatCoordinate = (lat, lng) => {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}°${latDir}, ${Math.abs(lng).toFixed(4)}°${lngDir}`;
};

export const getSeverityFromThreat = (threat) => {
  const critical = ['Gun', 'Bomb', 'Explosion', 'Fire', 'Weapon Detection', 'Drone Intrusion', 'Boat Intrusion'];
  const high = ['Knife', 'Unauthorized Person', 'Restricted Zone Entry'];
  const medium = ['Smoke', 'Vehicle', 'Drone', 'Boat'];

  if (critical.some((t) => threat.includes(t) || t.includes(threat))) return 'critical';
  if (high.some((t) => threat.includes(t) || t.includes(threat))) return 'high';
  if (medium.some((t) => threat.includes(t) || t.includes(threat))) return 'medium';
  return 'low';
};

export const isCriticalAlarmThreat = (threat, criticalList) => {
  return criticalList.some(
    (item) => threat.toLowerCase().includes(item.toLowerCase()) || item.toLowerCase().includes(threat.toLowerCase())
  );
};

export const generateId = (prefix = 'SX') => {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
};

export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export const randomInRange = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export const debounce = (fn, delay = 300) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

export const getBatteryColor = (level) => {
  if (level > 60) return '#00ff88';
  if (level > 30) return '#ffc107';
  return '#ff3366';
};

export const getStatusBadgeClass = (status) => {
  const map = {
    active: 'bg-success',
    online: 'bg-success',
    patrolling: 'bg-info',
    idle: 'bg-secondary',
    warning: 'bg-warning text-dark',
    critical: 'bg-danger',
    offline: 'bg-dark',
    charging: 'bg-primary',
    'return-home': 'bg-warning text-dark',
    mission: 'bg-info',
  };
  return map[status?.toLowerCase()] || 'bg-secondary';
};

export const truncate = (str, length = 40) => {
  if (!str || str.length <= length) return str;
  return `${str.slice(0, length)}...`;
};

export const downloadJSON = (data, filename) => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};
