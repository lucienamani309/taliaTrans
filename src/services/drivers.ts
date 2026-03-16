import type { Driver, DriverProfile, DriverStatus } from '../types/driver';

let drivers: Driver[] = [
  {
    id: 'DRV-1001',
    name: 'Jean Kabila',
    phone: '+243 970 000 001',
    city: 'Goma',
    vehicleType: 'Toyota Corolla',
    status: 'pending',
    tokensBalance: 120,
    totalTrips: 340,
    averageRating: 4.7,
    totalEarnings: 4300000
  },
  {
    id: 'DRV-1002',
    name: 'Aline Mukeba',
    phone: '+243 970 000 002',
    city: 'Bukavu',
    vehicleType: 'Hyundai Accent',
    status: 'active',
    tokensBalance: 60,
    totalTrips: 210,
    averageRating: 4.5,
    totalEarnings: 3100000
  },
  {
    id: 'DRV-1003',
    name: 'Patrick Numbi',
    phone: '+243 970 000 003',
    city: 'Butembo',
    vehicleType: 'Toyota Premio',
    status: 'suspended',
    tokensBalance: 0,
    totalTrips: 120,
    averageRating: 4.1,
    totalEarnings: 1500000
  }
];

export async function fetchDrivers(): Promise<Driver[]> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return drivers;
}

export async function fetchDriverById(id: string): Promise<DriverProfile> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const driver = drivers.find((d) => d.id === id);
  if (!driver) {
    throw new Error('Driver not found');
  }

  return {
    ...driver,
    documents: [
      {
        id: `${id}-lic`,
        type: 'license',
        name: "Driver's License",
        url: '#',
        uploadedAt: '2026-03-01'
      },
      {
        id: `${id}-reg`,
        type: 'registration',
        name: 'Vehicle Registration',
        url: '#',
        uploadedAt: '2026-02-15'
      },
      {
        id: `${id}-ins`,
        type: 'insurance',
        name: 'Insurance Certificate',
        url: '#',
        uploadedAt: '2026-02-20'
      }
    ],
    stats: {
      totalTrips: driver.totalTrips,
      totalEarnings: driver.totalEarnings,
      averageRating: driver.averageRating
    }
  };
}

export async function updateDriverStatus(id: string, status: DriverStatus): Promise<Driver> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const idx = drivers.findIndex((d) => d.id === id);
  if (idx === -1) {
    throw new Error('Driver not found');
  }
  drivers[idx] = { ...drivers[idx], status };
  return drivers[idx];
}

export function getDriversSnapshot(): Driver[] {
  return drivers;
}

export function adjustDriverTokens(id: string, delta: number): Driver {
  const idx = drivers.findIndex((d) => d.id === id);
  if (idx === -1) {
    throw new Error('Driver not found');
  }
  const next = Math.max(0, drivers[idx].tokensBalance + delta);
  drivers[idx] = { ...drivers[idx], tokensBalance: next };
  return drivers[idx];
}

