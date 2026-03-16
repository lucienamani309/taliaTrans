import type { Rider, RiderProfile, RiderStatus, RiderTrip, RiderPayment, RiderRating } from '../types/rider';

let riders: Rider[] = [
  {
    id: 'RDR-2001',
    name: 'Chantal Mwamba',
    phone: '+243 970 100 001',
    city: 'Goma',
    status: 'active',
    totalTrips: 58,
    totalSpent: 420000
  },
  {
    id: 'RDR-2002',
    name: 'Dieudonné Kaseya',
    phone: '+243 970 100 002',
    city: 'Bukavu',
    status: 'active',
    totalTrips: 34,
    totalSpent: 260000
  },
  {
    id: 'RDR-2003',
    name: 'Mado Kasinga',
    phone: '+243 970 100 003',
    city: 'Uvira',
    status: 'suspended',
    totalTrips: 12,
    totalSpent: 80000
  }
];

function buildProfile(rider: Rider): RiderProfile {
  const baseTrips: RiderTrip[] = [
    {
      id: 'TRIP-5001',
      date: '2026-03-10 09:24',
      origin: 'Goma centre',
      destination: 'Katindo',
      price: 8000,
      driverName: 'Jean Kabila',
      status: 'completed'
    },
    {
      id: 'TRIP-5002',
      date: '2026-03-09 18:12',
      origin: 'Virunga',
      destination: 'CBCA Ndosho',
      price: 9500,
      driverName: 'Aline Mukeba',
      status: 'completed'
    },
    {
      id: 'TRIP-5003',
      date: '2026-03-08 14:30',
      origin: 'Keshero',
      destination: 'Goma centre',
      price: 7000,
      driverName: 'Patrick Numbi',
      status: 'cancelled'
    }
  ];

  const basePayments: RiderPayment[] = [
    {
      id: 'PAY-7001',
      date: '2026-03-10 09:27',
      amount: 8000,
      method: 'mobile_money',
      tripId: 'TRIP-5001'
    },
    {
      id: 'PAY-7002',
      date: '2026-03-09 18:15',
      amount: 9500,
      method: 'cash',
      tripId: 'TRIP-5002'
    }
  ];

  const baseRatings: RiderRating[] = [
    {
      id: 'RATING-8001',
      date: '2026-03-10',
      driverName: 'Jean Kabila',
      score: 5,
      comment: 'Very friendly and safe driving.'
    },
    {
      id: 'RATING-8002',
      date: '2026-03-09',
      driverName: 'Aline Mukeba',
      score: 4,
      comment: 'On time and professional.'
    }
  ];

  return {
    ...rider,
    trips: baseTrips,
    payments: basePayments,
    ratings: baseRatings
  };
}

export async function fetchRiders(): Promise<Rider[]> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return riders;
}

export async function fetchRiderById(id: string): Promise<RiderProfile> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const rider = riders.find((r) => r.id === id);
  if (!rider) {
    throw new Error('Rider not found');
  }
  return buildProfile(rider);
}

export async function updateRiderStatus(id: string, status: RiderStatus): Promise<Rider> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const idx = riders.findIndex((r) => r.id === id);
  if (idx === -1) {
    throw new Error('Rider not found');
  }
  riders[idx] = { ...riders[idx], status };
  return riders[idx];
}

