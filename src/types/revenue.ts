export interface RevenueKpis {
  totalPlatformRevenue: number;
  totalCommission: number;
  totalTrips: number;
}

export interface CityRevenuePoint {
  city: 'Goma' | 'Bukavu' | 'Butembo' | 'Uvira';
  revenue: number;
  trips: number;
}

export interface DailyRevenuePoint {
  date: string; // MM-DD
  revenue: number;
  trips: number;
}

export interface PaymentTransactionRow {
  id: string;
  tripId: string;
  city: 'Goma' | 'Bukavu' | 'Butembo' | 'Uvira';
  date: string; // ISO
  rider: string;
  driver: string;
  amountPaid: number;
  commissionRate: number;
  commission: number;
  driverEarnings: number;
  paymentMethod: 'cash' | 'card' | 'mobile_money';
}

export interface RevenueAnalytics {
  kpis: RevenueKpis;
  revenuePerCity: CityRevenuePoint[];
  revenuePerDay: DailyRevenuePoint[];
  transactions: PaymentTransactionRow[];
}

