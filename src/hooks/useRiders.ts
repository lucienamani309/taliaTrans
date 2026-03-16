import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchRiderById, fetchRiders, updateRiderStatus } from '../services/riders';
import type { RiderStatus } from '../types/rider';

export const RIDERS_QUERY_KEY = ['riders', 'list'];
export const RIDER_QUERY_KEY = (id: string) => ['riders', 'detail', id];

export function useRiders() {
  return useQuery({
    queryKey: RIDERS_QUERY_KEY,
    queryFn: fetchRiders,
    staleTime: 60_000
  });
}

export function useRider(id: string) {
  return useQuery({
    queryKey: RIDER_QUERY_KEY(id),
    queryFn: () => fetchRiderById(id),
    enabled: Boolean(id),
    staleTime: 60_000
  });
}

export function useRiderStatusMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: RiderStatus }) => updateRiderStatus(id, status),
    onSuccess: (rider) => {
      queryClient.invalidateQueries({ queryKey: RIDERS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: RIDER_QUERY_KEY(rider.id) });
    }
  });
}

