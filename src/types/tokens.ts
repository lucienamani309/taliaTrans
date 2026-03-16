export type TokenTransactionType = 'credit' | 'deduct';
export type TokenPaymentMethod = 'cash' | 'card' | 'mobile_money' | 'adjustment';

export interface TokenTransaction {
  id: string;
  driverId: string;
  driverName: string;
  amount: number; // positive integer
  type: TokenTransactionType;
  paymentMethod: TokenPaymentMethod;
  date: string; // ISO string
}

export interface TokenStats {
  totalTokensSold: number;
  tokensUsedToday: number;
  activeDriversWithTokens: number;
}

