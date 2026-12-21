import type { TranslationKey } from './i18n';

export type Locale = 'hi-Latn' | 'hi-IN' | 'en-US';

export type ScreenName =
  | 'splash'
  | 'home'
  | 'medicine'
  | 'prescription'
  | 'confirmation'
  | 'payment'
  | 'requests'
  | 'nearby'
  | 'help'
  | 'reviews';

export interface Owner {
  name: string;
  roleKey: TranslationKey;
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

export type UnitKey =
  | 'unitTablet'
  | 'unitStrip'
  | 'unitPack'
  | 'unitBottle'
  | 'unitSachet';

export interface Medicine {
  id: string;
  name: string;
  strength: string;
  packKey: TranslationKey;
  unitKey: UnitKey;
  demoPrice: number;
}

export interface RequestItem {
  id: string;
  name: string;
  strength?: string;
  unitKey: UnitKey;
  quantity: number;
  medicineId?: string;
  packKey?: TranslationKey;
  demoPrice?: number;
}

export interface SampleImage {
  id: string;
  src: string;
  labelKey: TranslationKey;
}

export type ShopResponse = 'pending' | 'available' | 'unavailable' | 'tomorrow';

export type FulfillmentStage = 'none' | 'preparing' | 'ready' | 'collected';

export interface RequestRecord {
  id: string;
  kind: 'medicine' | 'prescription';
  pharmacyId: string;
  createdAt: string;
  response: ShopResponse;
  stage: FulfillmentStage;
  items: RequestItem[];
  note?: string;
  sampleImage?: string;
  paymentDone?: boolean;
  pickupCode?: string;
  reviewed?: boolean;
  reviewId?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  demo: true;
  mine?: boolean;
  pharmacyId?: string;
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
