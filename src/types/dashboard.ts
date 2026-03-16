export interface DashboardStats {
  totalTripsToday: number;
  activeDrivers: number;
  totalRiders: number;
  revenueToday: number;
  tokensSoldToday: number;
}

export interface DailyMetricPoint {
  date: string;
  value: number;
}

export interface DashboardCharts {
  tripsPerDay: DailyMetricPoint[];
  revenuePerDay: DailyMetricPoint[];
  newUsersPerDay: DailyMetricPoint[];
}

