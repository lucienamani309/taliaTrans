import { useQuery } from '@tanstack/react-query';
import { fetchRevenueAnalytics } from '../services/revenue';

export const REVENUE_QUERY_KEY = ['revenue', 'analytics'];

export function useRevenueAnalytics() {
  return useQuery({
    queryKey: REVENUE_QUERY_KEY,
    queryFn: fetchRevenueAnalytics,
    staleTime: 30_000
  });
}

