import type { LatLng, Trip, TripDetail, TripStatus, PaymentMethod, TripTimelineEvent } from '../types/trip';

let trips: Trip[] = Array.from({ length: 57 }).map((_, idx) => {
  const i = idx + 1;
  const city = (['Goma', 'Bukavu', 'Butembo', 'Uvira'] as const)[i % 4];
  const statuses: TripStatus[] = ['pending', 'assigned', 'in_progress', 'completed', 'cancelled'];
  const status = statuses[i % statuses.length];

  const driver =
    status === 'pending'
      ? null
      : {
          id: `DRV-${1000 + (i % 3) + 1}`,
          name: ['Jean Kabila', 'Aline Mukeba', 'Patrick Numbi'][i % 3],
          phone: `+243 970 000 00${(i % 3) + 1}`,
          vehicle: ['Toyota Corolla', 'Hyundai Accent', 'Toyota Premio'][i % 3]
        };

  const rider = {
    id: `RDR-${2000 + ((i % 3) + 1)}`,
    name: ['Chantal Mwamba', 'Dieudonné Kaseya', 'Mado Kasinga'][i % 3],
    phone: `+243 970 100 00${(i % 3) + 1}`
  };

  const created = new Date();
  created.setDate(created.getDate() - (i % 14));
  created.setHours(8 + (i % 10), (i * 7) % 60, 0, 0);

  const pickup: LatLng = { lat: -1.67 + (i % 10) * 0.002, lng: 29.22 + (i % 10) * 0.002 };
  const dest: LatLng = { lat: pickup.lat + 0.01, lng: pickup.lng + 0.008 };

  const distanceKm = Number((3 + (i % 12) * 0.6).toFixed(1));
  const price = Math.round(5000 + distanceKm * 1200 + (i % 5) * 500);

  return {
    id: `TRIP-${5000 + i}`,
    city,
    rider,
    driver,
    pickup: {
      address: `${city} pickup point ${i}`,
      location: pickup
    },
    destination: {
      address: `${city} destination ${i}`,
      location: dest
    },
    distanceKm,
    price,
    status,
    createdAt: created.toISOString()
  };
});

export interface TripsQuery {
  page: number;
  pageSize: number;
  city?: Trip['city'] | '';
  status?: TripStatus | '';
  driver?: string; // name or id search
  dateFrom?: string; // YYYY-MM-DD
  dateTo?: string; // YYYY-MM-DD
}

export interface TripsResult {
  items: Trip[];
  total: number;
  page: number;
  pageSize: number;
}

function toDateOnly(iso: string): string {
  return iso.slice(0, 10);
}

function matchesDateRange(createdAtIso: string, from?: string, to?: string) {
  const d = toDateOnly(createdAtIso);
  if (from && d < from) return false;
  if (to && d > to) return false;
  return true;
}

export async function fetchTrips(query: TripsQuery): Promise<TripsResult> {
  await new Promise((resolve) => setTimeout(resolve, 450));

  const term = (query.driver ?? '').trim().toLowerCase();
  const filtered = trips.filter((t) => {
    const cityOk = query.city ? t.city === query.city : true;
    const statusOk = query.status ? t.status === query.status : true;
    const driverOk = term
      ? (t.driver?.name.toLowerCase().includes(term) ?? false) || (t.driver?.id.toLowerCase().includes(term) ?? false)
      : true;
    const dateOk = matchesDateRange(t.createdAt, query.dateFrom, query.dateTo);
    return cityOk && statusOk && driverOk && dateOk;
  });

  const total = filtered.length;
  const start = (query.page - 1) * query.pageSize;
  const end = start + query.pageSize;
  const items = filtered.slice(start, end);

  return {
    items,
    total,
    page: query.page,
    pageSize: query.pageSize
  };
}

function buildTimeline(status: TripStatus, createdAtIso: string): TripTimelineEvent[] {
  const base = new Date(createdAtIso);
  const mk = (mins: number) => {
    const d = new Date(base);
    d.setMinutes(d.getMinutes() + mins);
    return d.toISOString();
  };

  const all: TripTimelineEvent[] = [
    { step: 'requested', label: 'Requested', at: mk(0) },
    { step: 'driver_assigned', label: 'Driver assigned', at: mk(3) },
    { step: 'driver_arriving', label: 'Driver arriving', at: mk(7) },
    { step: 'trip_started', label: 'Trip started', at: mk(10) },
    { step: 'trip_completed', label: 'Trip completed', at: mk(35) }
  ];

  if (status === 'pending') return all.slice(0, 1);
  if (status === 'assigned') return all.slice(0, 2);
  if (status === 'in_progress') return all.slice(0, 4);
  if (status === 'completed') return all;
  // cancelled: show up to started if it got there, else requested
  return all.slice(0, 2);
}

export async function fetchTripById(id: string): Promise<TripDetail> {
  await new Promise((resolve) => setTimeout(resolve, 450));
  const trip = trips.find((t) => t.id === id);
  if (!trip) throw new Error('Trip not found');

  const route: LatLng[] = [
    trip.pickup.location,
    { lat: (trip.pickup.location.lat + trip.destination.location.lat) / 2 + 0.004, lng: (trip.pickup.location.lng + trip.destination.location.lng) / 2 + 0.002 },
    trip.destination.location
  ];

  const method: PaymentMethod = (['cash', 'card', 'mobile_money'] as const)[Number(id.replace('TRIP-', '')) % 3];
  const commissionRate = 0.15;
  const commissionAmount = Math.round(trip.price * commissionRate);
  const driverEarnings = trip.price - commissionAmount;

  return {
    ...trip,
    route,
    payment: {
      method,
      totalAmount: trip.price,
      commissionRate,
      commissionAmount,
      driverEarnings
    },
    timeline: buildTimeline(trip.status, trip.createdAt)
  };
}

