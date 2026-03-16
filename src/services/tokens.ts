import type { TokenPaymentMethod, TokenStats, TokenTransaction } from '../types/tokens';
import { adjustDriverTokens, getDriversSnapshot } from './drivers';

let transactions: TokenTransaction[] = [
  {
    id: 'TTX-0001',
    driverId: 'DRV-1002',
    driverName: 'Aline Mukeba',
    amount: 100,
    type: 'credit',
    paymentMethod: 'mobile_money',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'TTX-0002',
    driverId: 'DRV-1002',
    driverName: 'Aline Mukeba',
    amount: 15,
    type: 'deduct',
    paymentMethod: 'adjustment',
    date: new Date().toISOString()
  }
];

function isToday(iso: string) {
  const d = iso.slice(0, 10);
  const today = new Date().toISOString().slice(0, 10);
  return d === today;
}

function nextId() {
  const n = transactions.length + 1;
  return `TTX-${String(n).padStart(4, '0')}`;
}

export async function fetchTokenTransactions(): Promise<TokenTransaction[]> {
  await new Promise((resolve) => setTimeout(resolve, 350));
  return [...transactions].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function creditTokens(params: {
  driverId: string;
  amount: number;
  paymentMethod: Exclude<TokenPaymentMethod, 'adjustment'>;
}): Promise<TokenTransaction> {
  await new Promise((resolve) => setTimeout(resolve, 350));
  if (!Number.isFinite(params.amount) || params.amount <= 0) {
    throw new Error('Amount must be a positive number');
  }

  const driver = adjustDriverTokens(params.driverId, Math.floor(params.amount));
  const tx: TokenTransaction = {
    id: nextId(),
    driverId: driver.id,
    driverName: driver.name,
    amount: Math.floor(params.amount),
    type: 'credit',
    paymentMethod: params.paymentMethod,
    date: new Date().toISOString()
  };
  transactions = [tx, ...transactions];
  return tx;
}

export async function deductTokens(params: { driverId: string; amount: number }): Promise<TokenTransaction> {
  await new Promise((resolve) => setTimeout(resolve, 350));
  if (!Number.isFinite(params.amount) || params.amount <= 0) {
    throw new Error('Amount must be a positive number');
  }

  const driver = adjustDriverTokens(params.driverId, -Math.floor(params.amount));
  const tx: TokenTransaction = {
    id: nextId(),
    driverId: driver.id,
    driverName: driver.name,
    amount: Math.floor(params.amount),
    type: 'deduct',
    paymentMethod: 'adjustment',
    date: new Date().toISOString()
  };
  transactions = [tx, ...transactions];
  return tx;
}

export async function fetchTokenStats(): Promise<TokenStats> {
  await new Promise((resolve) => setTimeout(resolve, 250));
  const totalTokensSold = transactions
    .filter((t) => t.type === 'credit')
    .reduce((sum, t) => sum + t.amount, 0);

  const tokensUsedToday = transactions
    .filter((t) => t.type === 'deduct' && isToday(t.date))
    .reduce((sum, t) => sum + t.amount, 0);

  const drivers = getDriversSnapshot();
  const activeDriversWithTokens = drivers.filter((d) => d.status === 'active' && d.tokensBalance > 0).length;

  return { totalTokensSold, tokensUsedToday, activeDriversWithTokens };
}

