import { useQuery } from '@tanstack/react-query';
import { fetchAdminNotifications } from '../services/notifications';

export const NOTIFICATIONS_QUERY_KEY = ['admin', 'notifications'];

export function useAdminNotifications() {
  return useQuery({
    queryKey: NOTIFICATIONS_QUERY_KEY,
    queryFn: fetchAdminNotifications,
    refetchInterval: 10_000,
    staleTime: 0
  });
}

