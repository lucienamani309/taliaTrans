import { useQuery } from '@tanstack/react-query';
import type { ReportsFilters } from '../types/reports';
import { generateReport } from '../services/reports';

export const REPORTS_QUERY_KEY = (filters: ReportsFilters) => ['reports', 'generate', filters];

export function useReport(filters: ReportsFilters, enabled: boolean) {
  return useQuery({
    queryKey: REPORTS_QUERY_KEY(filters),
    queryFn: () => generateReport(filters),
    enabled,
    staleTime: 0
  });
}

