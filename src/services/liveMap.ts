import type { LiveDriver, LiveMapSnapshot, LiveTrip } from '../types/liveMap';
import type { LatLng } from '../types/trip';

function jitter(value: number, amount: number) {
  return value + (Math.random() - 0.5) * amount;
}

function moveTowards(from: LatLng, to: LatLng, step: number): LatLng {
  const dLat = to.lat - from.lat;
  const dLng = to.lng - from.lng;
  const dist = Math.sqrt(dLat * dLat + dLng * dLng) || 1;
  const ratio = Math.min(1, step / dist);
  return {
    lat: from.lat + dLat * ratio,
    lng: from.lng + dLng * ratio
  };
}

// Base coordinates (rough) for the operating cities
const CITY_CENTERS: Record<LiveDriver['city'], LatLng> = {
  Goma: { lat: -1.6788, lng: 29.2218 },
  Bukavu: { lat: -2.5097, lng: 28.8556 },
  Butembo: { lat: 0.1416, lng: 29.2910 },
  Uvira: { lat: -3.3946, lng: 29.1370 }
};

let drivers: LiveDriver[] = [
  {
    id: 'DRV-1001',
    name: 'Jean Kabila',
    vehicleType: 'Toyota Corolla',
    status: 'busy',
    city: 'Goma',
    location: { lat: CITY_CENTERS.Goma.lat + 0.01, lng: CITY_CENTERS.Goma.lng + 0.005 },
    updatedAt: new Date().toISOString()
  },
  {
    id: 'DRV-1002',
    name: 'Aline Mukeba',
    vehicleType: 'Hyundai Accent',
    status: 'online',
    city: 'Bukavu',
    location: { lat: CITY_CENTERS.Bukavu.lat + 0.008, lng: CITY_CENTERS.Bukavu.lng - 0.004 },
    updatedAt: new Date().toISOString()
  },
  {
    id: 'DRV-1003',
    name: 'Patrick Numbi',
    vehicleType: 'Toyota Premio',
    status: 'offline',
    city: 'Butembo',
    location: { lat: CITY_CENTERS.Butembo.lat - 0.006, lng: CITY_CENTERS.Butembo.lng + 0.006 },
    updatedAt: new Date().toISOString()
  },
  {
    id: 'DRV-1004',
    name: 'Sarah Bahati',
    vehicleType: 'Motorbike',
    status: 'busy',
    city: 'Uvira',
    location: { lat: CITY_CENTERS.Uvira.lat + 0.004, lng: CITY_CENTERS.Uvira.lng + 0.003 },
    updatedAt: new Date().toISOString()
  }
];

let trips: LiveTrip[] = [
  {
    id: 'TRIP-9001',
    city: 'Goma',
    driverId: 'DRV-1001',
    driverName: 'Jean Kabila',
    riderName: 'Chantal Mwamba',
    pickup: { lat: CITY_CENTERS.Goma.lat + 0.006, lng: CITY_CENTERS.Goma.lng + 0.002 },
    destination: { lat: CITY_CENTERS.Goma.lat + 0.02, lng: CITY_CENTERS.Goma.lng + 0.015 },
    driverLocation: { lat: CITY_CENTERS.Goma.lat + 0.012, lng: CITY_CENTERS.Goma.lng + 0.006 },
    startedAt: new Date(Date.now() - 8 * 60 * 1000).toISOString()
  },
  {
    id: 'TRIP-9002',
    city: 'Uvira',
    driverId: 'DRV-1004',
    driverName: 'Sarah Bahati',
    riderName: 'Mado Kasinga',
    pickup: { lat: CITY_CENTERS.Uvira.lat + 0.003, lng: CITY_CENTERS.Uvira.lng - 0.003 },
    destination: { lat: CITY_CENTERS.Uvira.lat + 0.016, lng: CITY_CENTERS.Uvira.lng + 0.01 },
    driverLocation: { lat: CITY_CENTERS.Uvira.lat + 0.006, lng: CITY_CENTERS.Uvira.lng + 0.002 },
    startedAt: new Date(Date.now() - 3 * 60 * 1000).toISOString()
  }
];

function tickSimulation() {
  const nowIso = new Date().toISOString();

  // Move online/busy drivers with slight jitter
  drivers = drivers.map((d) => {
    if (d.status === 'offline') {
      return { ...d, updatedAt: nowIso };
    }

    // If driver has an ongoing trip, move towards destination
    const trip = trips.find((t) => t.driverId === d.id);
    if (trip) {
      const next = moveTowards(trip.driverLocation, trip.destination, 0.0025);
      return { ...d, location: next, updatedAt: nowIso };
    }

    return {
      ...d,
      location: {
        lat: jitter(d.location.lat, 0.004),
        lng: jitter(d.location.lng, 0.004)
      },
      updatedAt: nowIso
    };
  });

  // Move trip driver locations towards destination
  trips = trips.map((t) => {
    const next = moveTowards(t.driverLocation, t.destination, 0.003);
    return { ...t, driverLocation: next };
  });
}

export async function fetchLiveMapSnapshot(): Promise<LiveMapSnapshot> {
  await new Promise((resolve) => setTimeout(resolve, 250));
  tickSimulation();

  // ensure busy drivers match trip locations
  const tripsByDriver = new Map(trips.map((t) => [t.driverId, t.driverLocation]));
  const syncedDrivers = drivers.map((d) => {
    const loc = tripsByDriver.get(d.id);
    return loc ? { ...d, location: loc } : d;
  });

  return {
    drivers: syncedDrivers,
    trips
  };
}

