import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchDriverById, fetchDrivers, updateDriverStatus } from '../services/drivers';
import type { DriverStatus } from '../types/driver';

export const DRIVERS_QUERY_KEY = ['drivers', 'list'];
export const DRIVER_QUERY_KEY = (id: string) => ['drivers', 'detail', id];

export function useDrivers() {
  return useQuery({
    queryKey: DRIVERS_QUERY_KEY,
    queryFn: fetchDrivers,
    staleTime: 60_000
  });
}

export function useDriver(id: string) {
  return useQuery({
    queryKey: DRIVER_QUERY_KEY(id),
    queryFn: () => fetchDriverById(id),
    enabled: Boolean(id),
    staleTime: 60_000
  });
}

export function useDriverStatusMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: DriverStatus }) => updateDriverStatus(id, status),
    onSuccess: (driver) => {
      queryClient.invalidateQueries({ queryKey: DRIVERS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: DRIVER_QUERY_KEY(driver.id) });
    }
  });
}

