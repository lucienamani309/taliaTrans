import { useQuery } from '@tanstack/react-query';
import { fetchTripById, fetchTrips } from '../services/trips';
import type { TripsQuery } from '../services/trips';

export const TRIPS_QUERY_KEY = (q: TripsQuery) => ['trips', 'list', q];
export const TRIP_QUERY_KEY = (id: string) => ['trips', 'detail', id];

export function useTrips(query: TripsQuery) {
  return useQuery({
    queryKey: TRIPS_QUERY_KEY(query),
    queryFn: () => fetchTrips(query),
    keepPreviousData: true,
    staleTime: 30_000
  });
}

export function useTrip(id: string) {
  return useQuery({
    queryKey: TRIP_QUERY_KEY(id),
    queryFn: () => fetchTripById(id),
    enabled: Boolean(id),
    staleTime: 30_000
  });
}

