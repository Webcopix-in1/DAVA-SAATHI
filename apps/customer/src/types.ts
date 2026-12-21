import type { TranslationKey } from './i18n';

export type Locale = 'hi-Latn' | 'hi-IN' | 'en-US';

export type ScreenName =
  | 'splash'
  | 'home'
  | 'medicine'
  | 'prescription'
  | 'confirmation'
  | 'requests'
  | 'nearby'
  | 'help';

export interface Owner {
  name: string;
  photo?: string;
}

export interface ShopHours {
  open: string;
  close: string;
}

export interface Pharmacy {
  id: string;
  qrSlug: string;
  name: string;
  address: string;
  area: string;
  distanceKm: number;
  phone: string;
  image: string;
  hours?: ShopHours;
  owner?: Owner;
}

export interface Medicine {
  id: string;
  name: string;
  strength: string;
  packKey: TranslationKey;
}

export interface SampleImage {
  id: string;
  src: string;
  labelKey: TranslationKey;
}

export type DemoStatus = 'pending' | 'available' | 'unavailable' | 'tomorrow';

export interface RequestRecord {
  id: string;
  kind: 'medicine' | 'prescription';
  pharmacyId: string;
  createdAt: string;
  status: DemoStatus;
  medicineName?: string;
  quantity?: number;
  note?: string;
  sampleImage?: string;
}

export interface RouteState {
  screen: ScreenName;
  requestId?: string;
  fromSubmit?: boolean;
}

export interface Profile {
  name: string;
  phone: string;
}
