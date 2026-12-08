export type Language = 'en' | 'hi';

export type District = 'Vaishali' | 'Chapra';

export type ServiceId =
  | 'ac-service'
  | 'tv-repair'
  | 'fridge-repair'
  | 'washing-machine'
  | 'geyser'
  | 'electrician';

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface ServiceItem {
  id: ServiceId;
  index: string;
  nameEn: string;
  nameHi: string;
  taglineEn: string;
  taglineHi: string;
  visitFee: number;
  etaEn: string;
  etaHi: string;
  includesEn: string[];
  includesHi: string[];
}

export interface BookingRecord {
  bookingId: string;
  serviceId: ServiceId;
  serviceNameEn: string;
  serviceNameHi: string;
  customerName: string;
  mobile: string;
  district: District;
  address: string;
  preferredDate: string;
  preferredTime: string;
  status: BookingStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
  createdAtMs?: number;
}

export interface BookingFormValues {
  serviceId: ServiceId;
  customerName: string;
  mobile: string;
  district: District;
  address: string;
  preferredDate: string;
  preferredTime: string;
}
