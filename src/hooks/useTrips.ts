import { useState, useEffect } from 'react';
import { Trip } from '../types';
import { api } from '../services/api';

export function useTrips(city?: string) {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await api.getTrips(city);
        setTrips(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch trips');
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
  }, [city]);

  const refetch = async () => {
    const data = await api.getTrips(city);
    setTrips(data);
  };

  return { trips, loading, error, refetch };
}
