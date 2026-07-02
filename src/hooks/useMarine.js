import { useState, useEffect, useCallback } from 'react';
import { getBoats, getBoatById } from '../services/marineService';

export const useMarine = (boatId = null) => {
  const [boats, setBoats] = useState([]);
  const [selectedBoat, setSelectedBoat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBoats = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getBoats();
      if (response.success) setBoats(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchBoat = useCallback(async (id) => {
    try {
      const response = await getBoatById(id);
      if (response.success) setSelectedBoat(response.data);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    fetchBoats();
  }, [fetchBoats]);

  useEffect(() => {
    if (boatId) fetchBoat(boatId);
  }, [boatId, fetchBoat]);

  return { boats, selectedBoat, loading, error, fetchBoats, setSelectedBoat };
};

export default useMarine;
