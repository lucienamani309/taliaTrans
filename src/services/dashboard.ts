import type { DashboardStats, DashboardCharts, DailyMetricPoint } from '../types/dashboard';

function generateLast7Days(base: number, variance: number): DailyMetricPoint[] {
  const days: DailyMetricPoint[] = [];
  const now = new Date();

  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const value = Math.max(0, Math.round(base + (Math.random() - 0.5) * variance));
    days.push({
      date: d.toISOString().slice(5, 10), // MM-DD
      value
    });
  }

  return days;
}

export async function fetchDashboardStats(): Promise<DashboardStats> {
  await new Promise((resolve) => setTimeout(resolve, 400));

  return {
    totalTripsToday: 1240,
    activeDrivers: 312,
    totalRiders: 9834,
    revenueToday: 154300, // in local currency smallest unit if needed
    tokensSoldToday: 4320
  };
}

export async function fetchDashboardCharts(): Promise<DashboardCharts> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    tripsPerDay: generateLast7Days(1000, 250),
    revenuePerDay: generateLast7Days(145000, 30000),
    newUsersPerDay: generateLast7Days(120, 40)
  };
}

