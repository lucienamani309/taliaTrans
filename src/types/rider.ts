export type RiderStatus = 'active' | 'suspended';

export interface Rider {
  id: string;
  name: string;
  phone: string;
  city: 'Goma' | 'Bukavu' | 'Butembo' | 'Uvira';
  status: RiderStatus;
  totalTrips: number;
  totalSpent: number;
}

export interface RiderTrip {
  id: string;
  date: string;
  origin: string;
  destination: string;
  price: number;
  driverName: string;
  status: 'completed' | 'cancelled';
}

export interface RiderPayment {
  id: string;
  date: string;
  amount: number;
  method: 'cash' | 'card' | 'mobile_money';
  tripId: string;
}

export interface RiderRating {
  id: string;
  date: string;
  driverName: string;
  score: number;
  comment?: string;
}

export interface RiderProfile extends Rider {
  trips: RiderTrip[];
  payments: RiderPayment[];
  ratings: RiderRating[];
}

