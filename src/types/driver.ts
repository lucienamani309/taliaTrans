export type DriverStatus = 'pending' | 'active' | 'suspended';

export interface Driver {
  id: string;
  name: string;
  phone: string;
  city: 'Goma' | 'Bukavu' | 'Butembo' | 'Uvira';
  vehicleType: string;
  status: DriverStatus;
  tokensBalance: number;
  totalTrips: number;
  averageRating: number;
  totalEarnings: number;
}

export interface DriverDocument {
  id: string;
  type: 'license' | 'registration' | 'insurance';
  name: string;
  url: string;
  uploadedAt: string;
}

export interface DriverStats {
  totalTrips: number;
  totalEarnings: number;
  averageRating: number;
}

export interface DriverProfile extends Driver {
  documents: DriverDocument[];
  stats: DriverStats;
}

