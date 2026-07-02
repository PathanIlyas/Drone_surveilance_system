import { useState, useEffect, useCallback } from 'react';
import { getDrones, getDroneById, sendDroneCommand } from '../services/droneService';

export const useDrone = (droneId = null) => {
  const [drones, setDrones] = useState([]);
  const [selectedDrone, setSelectedDrone] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDrones = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getDrones();
      if (response.success) setDrones(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchDrone = useCallback(async (id) => {
    try {
      const response = await getDroneById(id);
      if (response.success) setSelectedDrone(response.data);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const sendCommand = useCallback(async (id, command) => {
    const response = await sendDroneCommand(id, command);
    if (response.success) {
      await fetchDrones();
      if (droneId === id) await fetchDrone(id);
    }
    return response;
  }, [droneId, fetchDrones, fetchDrone]);

  useEffect(() => {
    fetchDrones();
  }, [fetchDrones]);

  useEffect(() => {
    if (droneId) fetchDrone(droneId);
  }, [droneId, fetchDrone]);

  return { drones, selectedDrone, loading, error, fetchDrones, sendCommand, setSelectedDrone };
};

export default useDrone;
