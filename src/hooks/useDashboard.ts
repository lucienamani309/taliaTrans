import { useQuery } from '@tanstack/react-query';
import { fetchDashboardStats, fetchDashboardCharts } from '../services/dashboard';

export const DASHBOARD_STATS_QUERY_KEY = ['dashboard', 'stats'];
export const DASHBOARD_CHARTS_QUERY_KEY = ['dashboard', 'charts'];

export function useDashboardStats() {
  return useQuery({
    queryKey: DASHBOARD_STATS_QUERY_KEY,
    queryFn: fetchDashboardStats,
    staleTime: 60_000
  });
}

export function useDashboardCharts() {
  return useQuery({
    queryKey: DASHBOARD_CHARTS_QUERY_KEY,
    queryFn: fetchDashboardCharts,
    staleTime: 60_000
  });
}

