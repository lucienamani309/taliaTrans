import { useQuery } from '@tanstack/react-query';
import { fetchLiveMapSnapshot } from '../services/liveMap';

export const LIVE_MAP_QUERY_KEY = ['live-map', 'snapshot'];

export function useLiveMapSnapshot() {
  return useQuery({
    queryKey: LIVE_MAP_QUERY_KEY,
    queryFn: fetchLiveMapSnapshot,
    refetchInterval: 5000,
    staleTime: 0
  });
}

