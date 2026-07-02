import { useState, useEffect, useCallback } from 'react';
import { getRobots, getRobotById } from '../services/robotService';

export const useRobot = (robotId = null) => {
  const [robots, setRobots] = useState([]);
  const [selectedRobot, setSelectedRobot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRobots = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getRobots();
      if (response.success) setRobots(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchRobot = useCallback(async (id) => {
    try {
      const response = await getRobotById(id);
      if (response.success) setSelectedRobot(response.data);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    fetchRobots();
  }, [fetchRobots]);

  useEffect(() => {
    if (robotId) fetchRobot(robotId);
  }, [robotId, fetchRobot]);

  return { robots, selectedRobot, loading, error, fetchRobots, setSelectedRobot };
};

export default useRobot;
