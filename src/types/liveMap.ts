import type { LatLng } from './trip';

export type DriverLiveStatus = 'online' | 'busy' | 'offline';

export interface LiveDriver {
  id: string;
  name: string;
  vehicleType: string;
  status: DriverLiveStatus;
  city: 'Goma' | 'Bukavu' | 'Butembo' | 'Uvira';
  location: LatLng;
  updatedAt: string;
}

export interface LiveTrip {
  id: string;
  city: 'Goma' | 'Bukavu' | 'Butembo' | 'Uvira';
  driverId: string;
  driverName: string;
  riderName: string;
  pickup: LatLng;
  destination: LatLng;
  driverLocation: LatLng;
  startedAt: string;
}

export interface LiveMapSnapshot {
  drivers: LiveDriver[];
  trips: LiveTrip[];
}

