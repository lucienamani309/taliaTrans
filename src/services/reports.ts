import type { ReportsFilters, ReportResult, ReportRow } from '../types/reports';
import { getDriversSnapshot } from './drivers';

type City = 'Goma' | 'Bukavu' | 'Butembo' | 'Uvira';

const CITIES: City[] = ['Goma', 'Bukavu', 'Butembo', 'Uvira'];

function toDateOnly(iso: string) {
  return iso.slice(0, 10);
}

function withinRange(d: string, from?: string, to?: string) {
  if (from && d < from) return false;
  if (to && d > to) return false;
  return true;
}

function randomBetween(min: number, max: number) {
  return Math.floor(min + Math.random() * (max - min + 1));
}

function buildBaseTransactions(filters: ReportsFilters) {
  const drivers = getDriversSnapshot();
  const now = Date.now();
  const rows = Array.from({ length: 120 }).map((_, i) => {
    const driver = drivers[i % Math.max(1, drivers.length)];
    const city: City = (CITIES[i % CITIES.length] as City) ?? 'Goma';
    const date = new Date(now - (i % 45) * 24 * 60 * 60 * 1000 - (i % 10) * 60 * 60 * 1000);
    const amount = randomBetween(6000, 28000);
    const commissionRate = 0.15;
    const commission = Math.round(amount * commissionRate);

    return {
      date: date.toISOString(),
      day: toDateOnly(date.toISOString()),
      week: `${date.getFullYear()}-W${Math.ceil((Number(date) - Number(new Date(date.getFullYear(), 0, 1))) / (7 * 24 * 60 * 60 * 1000) + 1)}`,
      month: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`,
      city,
      driverId: driver?.id ?? `DRV-${1000 + i}`,
      driverName: driver?.name ?? 'Unknown driver',
      trips: 1,
      revenue: amount,
      commission,
      driverEarnings: amount - commission
    };
  });

  return rows.filter((r) => {
    const dateOk = withinRange(r.day, filters.dateFrom, filters.dateTo);
    const cityOk = filters.city ? r.city === filters.city : true;
    const driverOk = filters.driverId ? r.driverId === filters.driverId : true;
    return dateOk && cityOk && driverOk;
  });
}

function sum(rows: Array<Record<string, number>>, key: string) {
  return rows.reduce((s, r) => s + (r[key] ?? 0), 0);
}

export async function generateReport(filters: ReportsFilters): Promise<ReportResult> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const generatedAt = new Date().toISOString();
  const base = buildBaseTransactions(filters);

  if (filters.reportType === 'revenue') {
    const byCity = CITIES.map((city) => base.filter((r) => r.city === city)).map((rows, idx) => {
      const city = CITIES[idx];
      return {
        city,
        trips: rows.length,
        revenue: sum(rows as any, 'revenue'),
        commission: sum(rows as any, 'commission'),
        driverEarnings: sum(rows as any, 'driverEarnings')
      };
    });

    return {
      title: 'Revenue report',
      generatedAt,
      columns: [
        { key: 'city', label: 'City' },
        { key: 'trips', label: 'Trips', align: 'right' },
        { key: 'revenue', label: 'Revenue (CDF)', align: 'right' },
        { key: 'commission', label: 'Commission (CDF)', align: 'right' },
        { key: 'driverEarnings', label: 'Driver earnings (CDF)', align: 'right' }
      ],
      rows: byCity
    };
  }

  if (filters.reportType === 'drivers') {
    const byDriver = new Map<string, { driverId: string; driverName: string; trips: number; revenue: number; commission: number }>();
    base.forEach((r) => {
      const existing = byDriver.get(r.driverId);
      if (!existing) {
        byDriver.set(r.driverId, {
          driverId: r.driverId,
          driverName: r.driverName,
          trips: 1,
          revenue: r.revenue,
          commission: r.commission
        });
      } else {
        existing.trips += 1;
        existing.revenue += r.revenue;
        existing.commission += r.commission;
      }
    });

    return {
      title: 'Drivers report',
      generatedAt,
      columns: [
        { key: 'driverId', label: 'Driver ID' },
        { key: 'driverName', label: 'Driver' },
        { key: 'trips', label: 'Trips', align: 'right' },
        { key: 'revenue', label: 'Revenue (CDF)', align: 'right' },
        { key: 'commission', label: 'Commission (CDF)', align: 'right' }
      ],
      rows: Array.from(byDriver.values()).sort((a, b) => b.revenue - a.revenue)
    };
  }

  if (filters.reportType === 'daily') {
    const byDay = new Map<string, { day: string; trips: number; revenue: number; commission: number }>();
    base.forEach((r) => {
      const existing = byDay.get(r.day);
      if (!existing) byDay.set(r.day, { day: r.day, trips: 1, revenue: r.revenue, commission: r.commission });
      else {
        existing.trips += 1;
        existing.revenue += r.revenue;
        existing.commission += r.commission;
      }
    });

    return {
      title: 'Daily report',
      generatedAt,
      columns: [
        { key: 'day', label: 'Date' },
        { key: 'trips', label: 'Trips', align: 'right' },
        { key: 'revenue', label: 'Revenue (CDF)', align: 'right' },
        { key: 'commission', label: 'Commission (CDF)', align: 'right' }
      ],
      rows: Array.from(byDay.values()).sort((a, b) => (a.day < b.day ? 1 : -1))
    };
  }

  if (filters.reportType === 'weekly') {
    const byWeek = new Map<string, { week: string; trips: number; revenue: number; commission: number }>();
    base.forEach((r) => {
      const existing = byWeek.get(r.week);
      if (!existing) byWeek.set(r.week, { week: r.week, trips: 1, revenue: r.revenue, commission: r.commission });
      else {
        existing.trips += 1;
        existing.revenue += r.revenue;
        existing.commission += r.commission;
      }
    });

    return {
      title: 'Weekly report',
      generatedAt,
      columns: [
        { key: 'week', label: 'Week' },
        { key: 'trips', label: 'Trips', align: 'right' },
        { key: 'revenue', label: 'Revenue (CDF)', align: 'right' },
        { key: 'commission', label: 'Commission (CDF)', align: 'right' }
      ],
      rows: Array.from(byWeek.values()).sort((a, b) => (a.week < b.week ? 1 : -1))
    };
  }

  // monthly
  const byMonth = new Map<string, { month: string; trips: number; revenue: number; commission: number }>();
  base.forEach((r) => {
    const existing = byMonth.get(r.month);
    if (!existing) byMonth.set(r.month, { month: r.month, trips: 1, revenue: r.revenue, commission: r.commission });
    else {
      existing.trips += 1;
      existing.revenue += r.revenue;
      existing.commission += r.commission;
    }
  });

  return {
    title: 'Monthly report',
    generatedAt,
    columns: [
      { key: 'month', label: 'Month' },
      { key: 'trips', label: 'Trips', align: 'right' },
      { key: 'revenue', label: 'Revenue (CDF)', align: 'right' },
      { key: 'commission', label: 'Commission (CDF)', align: 'right' }
    ],
    rows: Array.from(byMonth.values()).sort((a, b) => (a.month < b.month ? 1 : -1))
  };
}

