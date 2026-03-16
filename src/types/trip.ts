export type TripStatus = 'pending' | 'assigned' | 'in_progress' | 'completed' | 'cancelled';

export type PaymentMethod = 'cash' | 'card' | 'mobile_money';

export interface LatLng {
  lat: number;
  lng: number;
}

export interface Trip {
  id: string;
  city: 'Goma' | 'Bukavu' | 'Butembo' | 'Uvira';
  rider: {
    id: string;
    name: string;
    phone: string;
  };
  driver: {
    id: string;
    name: string;
    phone: string;
    vehicle: string;
  } | null;
  pickup: {
    address: string;
    location: LatLng;
  };
  destination: {
    address: string;
    location: LatLng;
  };
  distanceKm: number;
  price: number;
  status: TripStatus;
  createdAt: string; // ISO-like string
}

export interface TripPaymentDetail {
  method: PaymentMethod;
  totalAmount: number;
  commissionRate: number; // 0..1
  commissionAmount: number;
  driverEarnings: number;
}

export type TripTimelineStep =
  | 'requested'
  | 'driver_assigned'
  | 'driver_arriving'
  | 'trip_started'
  | 'trip_completed';

export interface TripTimelineEvent {
  step: TripTimelineStep;
  at: string;
  label: string;
}

export interface TripDetail extends Trip {
  route: LatLng[];
  payment: TripPaymentDetail;
  timeline: TripTimelineEvent[];
}

