import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { creditTokens, deductTokens, fetchTokenStats, fetchTokenTransactions } from '../services/tokens';
import type { TokenPaymentMethod } from '../types/tokens';

export const TOKEN_STATS_QUERY_KEY = ['tokens', 'stats'];
export const TOKEN_TX_QUERY_KEY = ['tokens', 'transactions'];

export function useTokenStats() {
  return useQuery({
    queryKey: TOKEN_STATS_QUERY_KEY,
    queryFn: fetchTokenStats,
    staleTime: 30_000
  });
}

export function useTokenTransactions() {
  return useQuery({
    queryKey: TOKEN_TX_QUERY_KEY,
    queryFn: fetchTokenTransactions,
    staleTime: 10_000
  });
}

export function useCreditTokens() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (p: { driverId: string; amount: number; paymentMethod: Exclude<TokenPaymentMethod, 'adjustment'> }) =>
      creditTokens(p),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: TOKEN_STATS_QUERY_KEY });
      qc.invalidateQueries({ queryKey: TOKEN_TX_QUERY_KEY });
      qc.invalidateQueries({ queryKey: ['drivers', 'list'] });
      qc.invalidateQueries({ queryKey: ['drivers', 'detail'] });
    }
  });
}

export function useDeductTokens() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (p: { driverId: string; amount: number }) => deductTokens(p),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: TOKEN_STATS_QUERY_KEY });
      qc.invalidateQueries({ queryKey: TOKEN_TX_QUERY_KEY });
      qc.invalidateQueries({ queryKey: ['drivers', 'list'] });
      qc.invalidateQueries({ queryKey: ['drivers', 'detail'] });
    }
  });
}

