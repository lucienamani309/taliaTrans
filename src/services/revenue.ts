import type { RevenueAnalytics, PaymentTransactionRow, CityRevenuePoint, DailyRevenuePoint } from '../types/revenue';

const CITIES = ['Goma', 'Bukavu', 'Butembo', 'Uvira'] as const;
const DRIVERS = ['Jean Kabila', 'Aline Mukeba', 'Patrick Numbi', 'Sarah Bahati'] as const;
const RIDERS = ['Chantal Mwamba', 'Dieudonné Kaseya', 'Mado Kasinga', 'Patrick Munyaneza'] as const;
const METHODS = ['cash', 'card', 'mobile_money'] as const;

function randomBetween(min: number, max: number) {
  return Math.floor(min + Math.random() * (max - min + 1));
}

function lastNDays(n: number): string[] {
  const now = new Date();
  return Array.from({ length: n }).map((_, i) => {
    const d = new Date(now);
    d.setDate(now.getDate() - (n - 1 - i));
    return d.toISOString().slice(5, 10); // MM-DD
  });
}

function buildTransactions(count: number): PaymentTransactionRow[] {
  const now = Date.now();
  const commissionRate = 0.15;

  return Array.from({ length: count }).map((_, i) => {
    const tripId = `TRIP-${7000 + i}`;
    const city = CITIES[i % CITIES.length];
    const amountPaid = randomBetween(6000, 26000);
    const commission = Math.round(amountPaid * commissionRate);
    const driverEarnings = amountPaid - commission;
    const date = new Date(now - (i % 30) * 24 * 60 * 60 * 1000 - (i % 12) * 60 * 60 * 1000).toISOString();

    return {
      id: `PAY-${9000 + i}`,
      tripId,
      city,
      date,
      rider: RIDERS[i % RIDERS.length],
      driver: DRIVERS[i % DRIVERS.length],
      amountPaid,
      commissionRate,
      commission,
      driverEarnings,
      paymentMethod: METHODS[i % METHODS.length]
    };
  });
}

function aggregateByCity(transactions: PaymentTransactionRow[]): CityRevenuePoint[] {
  return CITIES.map((city) => {
    const rows = transactions.filter((t) => t.city === city);
    const revenue = rows.reduce((s, r) => s + r.amountPaid, 0);
    return { city, revenue, trips: rows.length };
  });
}

function aggregateByDay(transactions: PaymentTransactionRow[], days: string[]): DailyRevenuePoint[] {
  return days.map((d) => {
    const rows = transactions.filter((t) => t.date.slice(5, 10) === d);
    const revenue = rows.reduce((s, r) => s + r.amountPaid, 0);
    return { date: d, revenue, trips: rows.length };
  });
}

export async function fetchRevenueAnalytics(): Promise<RevenueAnalytics> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const transactions = buildTransactions(120);
  const days = lastNDays(14);
  const revenuePerCity = aggregateByCity(transactions);
  const revenuePerDay = aggregateByDay(transactions, days);

  const totalPlatformRevenue = transactions.reduce((s, r) => s + r.amountPaid, 0);
  const totalCommission = transactions.reduce((s, r) => s + r.commission, 0);
  const totalTrips = transactions.length;

  return {
    kpis: { totalPlatformRevenue, totalCommission, totalTrips },
    revenuePerCity,
    revenuePerDay,
    transactions: transactions.sort((a, b) => (a.date < b.date ? 1 : -1))
  };
}

