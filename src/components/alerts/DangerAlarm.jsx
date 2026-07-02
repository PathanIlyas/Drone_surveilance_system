import useAlerts from '../../hooks/useAlerts';

const DangerAlarm = () => {
  const { alarmPlaying } = useAlerts();

  if (!alarmPlaying) return null;

  return (
    <div className="alarm-indicator">
      ⚠ DANGER ALARM ACTIVE — CRITICAL THREAT DETECTED
    </div>
  );
};

export default DangerAlarm;
