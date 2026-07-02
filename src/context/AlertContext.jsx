import { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { CRITICAL_ALARM_THREATS, ALARM_DURATION_MS, THREAT_ALERT_TYPES } from '../utils/constants';
import { getSeverityFromThreat, isCriticalAlarmThreat, generateId } from '../utils/helpers';
import { threatHistory } from '../utils/fakeData';

const AlertContext = createContext(null);

export const AlertProvider = ({ children }) => {
  const [alerts, setAlerts] = useState(threatHistory);
  const [activePopup, setActivePopup] = useState(null);
  const [alarmPlaying, setAlarmPlaying] = useState(false);
  const playedAlarmsRef = useRef(new Set());
  const audioRef = useRef(null);
  const alarmTimeoutRef = useRef(null);

  const playDangerAlarm = useCallback((alertId) => {
    if (playedAlarmsRef.current.has(alertId)) return;
    playedAlarmsRef.current.add(alertId);

    setAlarmPlaying(true);

    try {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }

      const audio = new Audio('/sounds/danger-alarm.mp3');
      audio.volume = 0.8;
      audio.loop = false;
      audioRef.current = audio;

      audio.play().catch(() => {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();
        oscillator.connect(gain);
        gain.connect(ctx.destination);
        oscillator.frequency.value = 880;
        oscillator.type = 'square';
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + ALARM_DURATION_MS / 1000);
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + ALARM_DURATION_MS / 1000);
      });
    } catch {
      // silent fallback
    }

    if (alarmTimeoutRef.current) clearTimeout(alarmTimeoutRef.current);
    alarmTimeoutRef.current = setTimeout(() => {
      setAlarmPlaying(false);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }, ALARM_DURATION_MS);
  }, []);

  const triggerAlert = useCallback(
    (threatData) => {
      const isValidThreat = THREAT_ALERT_TYPES.some(
        (t) => threatData.type.toLowerCase().includes(t.toLowerCase()) || t.toLowerCase().includes(threatData.type.toLowerCase())
      );

      if (!isValidThreat) return null;

      const alert = {
        id: threatData.id || generateId('THR'),
        type: threatData.type,
        camera: threatData.camera || 'CAM-UNKNOWN',
        location: threatData.location || 'Unknown Location',
        time: threatData.time || new Date().toISOString(),
        confidence: threatData.confidence || 90,
        severity: threatData.severity || getSeverityFromThreat(threatData.type),
        status: 'active',
      };

      setAlerts((prev) => [alert, ...prev]);
      setActivePopup(alert);

      if (isCriticalAlarmThreat(alert.type, CRITICAL_ALARM_THREATS)) {
        playDangerAlarm(alert.id);
      }

      return alert;
    },
    [playDangerAlarm]
  );

  const dismissPopup = useCallback(() => {
    setActivePopup(null);
  }, []);

  const dismissAlert = useCallback((id) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, status: 'resolved' } : a)));
    setActivePopup((prev) => (prev?.id === id ? null : prev));
  }, []);

  const getActiveAlerts = useCallback(() => {
    return alerts.filter((a) => a.status === 'active' || a.status === 'investigating');
  }, [alerts]);

  const getCriticalCount = useCallback(() => {
    return alerts.filter((a) => a.severity === 'critical' && a.status !== 'resolved').length;
  }, [alerts]);

  useEffect(() => {
    return () => {
      if (alarmTimeoutRef.current) clearTimeout(alarmTimeoutRef.current);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  return (
    <AlertContext.Provider
      value={{
        alerts,
        activePopup,
        alarmPlaying,
        triggerAlert,
        dismissPopup,
        dismissAlert,
        getActiveAlerts,
        getCriticalCount,
        setActivePopup,
      }}
    >
      {children}
    </AlertContext.Provider>
  );
};

export const useAlertContext = () => {
  const context = useContext(AlertContext);
  if (!context) throw new Error('useAlertContext must be used within AlertProvider');
  return context;
};

export default AlertContext;
