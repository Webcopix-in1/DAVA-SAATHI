import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { Locale, TranslationKey } from '../i18n';
import { DEFAULT_LOCALE, translate } from '../i18n';
import type {
  Pharmacy,
  Profile,
  RequestItem,
  RequestRecord,
  Review,
  RouteState,
  FulfillmentStage,
  ShopResponse,
} from '../types';
import { getQrPharmacy } from '../data/pharmacies';
import { createSeedRequests, generatePickupCode } from '../data/requests';
import { confirmItems } from '../data/order';
import { demoReviews, sortReviews } from '../data/reviews';
import { isKnownUnit } from '../data/medicines';
import { playSuccessSound } from '../utils/sound';

const KEYS = {
  language: 'dawasaathi.customer.language.v1',
  profile: 'dawasaathi.customer.profile.v1',
  notifications: 'dawasaathi.customer.notifications.v1',
  requests: 'dawasaathi.customer.requests.v1',
  reviews: 'dawasaathi.customer.reviews.v1',
  sound: 'dawasaathi.customer.sound.v1',
};

const ROUTE_KEY = 'dawasaathi.customer.route.v1';

const VALID_SCREENS: RouteState['screen'][] = [
  'splash',
  'home',
  'medicine',
  'prescription',
  'confirmation',
  'payment',
  'requests',
  'nearby',
  'help',
  'reviews',
];

const VALID_RESPONSES: ShopResponse[] = ['pending', 'available', 'unavailable', 'tomorrow'];
const VALID_STAGES: FulfillmentStage[] = ['none', 'preparing', 'ready', 'collected'];

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be unavailable in private browsing; the demo still works in memory.
  }
}

function normalizeItems(raw: unknown): RequestItem[] {
  if (!Array.isArray(raw)) return [];
  const items: RequestItem[] = [];
  raw.forEach((entry, index) => {
    if (!entry || typeof entry !== 'object') return;
    const value = entry as Record<string, unknown>;
    const name = typeof value.name === 'string' ? value.name.trim() : '';
    if (!name) return;
    const unitKey =
      typeof value.unitKey === 'string' && isKnownUnit(value.unitKey) ? value.unitKey : 'unitPack';
    const quantity = typeof value.quantity === 'number' && value.quantity > 0 ? value.quantity : 1;
    items.push({
      id: typeof value.id === 'string' ? value.id : `item-${index}-${Date.now()}`,
      name,
      strength: typeof value.strength === 'string' ? value.strength : undefined,
      unitKey,
      quantity,
      medicineId: typeof value.medicineId === 'string' ? value.medicineId : undefined,
      packKey: typeof value.packKey === 'string' ? (value.packKey as RequestItem['packKey']) : undefined,
      demoPrice: typeof value.demoPrice === 'number' ? value.demoPrice : undefined,
    });
  });
  return items;
}

function normalizeRequest(raw: unknown, index: number): RequestRecord | null {
  if (!raw || typeof raw !== 'object') return null;
  const value = raw as Record<string, unknown>;
  const id = typeof value.id === 'string' ? value.id : `DS-LEGACY-${index}`;
  const kind = value.kind === 'prescription' ? 'prescription' : 'medicine';
  const response = VALID_RESPONSES.includes(value.response as ShopResponse)
    ? (value.response as ShopResponse)
    : VALID_RESPONSES.includes(value.status as ShopResponse)
      ? (value.status as ShopResponse)
      : 'pending';
  const stage = VALID_STAGES.includes(value.stage as FulfillmentStage)
    ? (value.stage as FulfillmentStage)
    : 'none';

  let items = normalizeItems(value.items);
  if (items.length === 0 && typeof value.medicineName === 'string' && value.medicineName.trim()) {
    items = [
      {
        id: `legacy-item-${index}`,
        name: value.medicineName.trim(),
        unitKey: 'unitPack',
        quantity: typeof value.quantity === 'number' && value.quantity > 0 ? value.quantity : 1,
      },
    ];
  }

  const paymentDone =
    Boolean(value.paymentDone) || ['preparing', 'ready', 'collected'].includes(stage);

  return {
    id,
    kind,
    pharmacyId: typeof value.pharmacyId === 'string' ? value.pharmacyId : 'sunrise',
    createdAt: typeof value.createdAt === 'string' ? value.createdAt : new Date().toISOString(),
    response,
    stage,
    items,
    note: typeof value.note === 'string' ? value.note : undefined,
    sampleImage: typeof value.sampleImage === 'string' ? value.sampleImage : undefined,
    paymentDone,
    pickupCode:
      typeof value.pickupCode === 'string'
        ? value.pickupCode
        : paymentDone
          ? generatePickupCode(id)
          : undefined,
    reviewed: Boolean(value.reviewed),
    reviewId: typeof value.reviewId === 'string' ? value.reviewId : undefined,
  };
}

function readRequests(): RequestRecord[] {
  const stored = readStorage<unknown>(KEYS.requests, null);
  if (Array.isArray(stored)) {
    const normalized = stored
      .map((entry, index) => normalizeRequest(entry, index))
      .filter((entry): entry is RequestRecord => entry !== null);
    if (normalized.length > 0) return normalized;
  }
  return createSeedRequests();
}

function readReviews(): Review[] {
  const stored = readStorage<unknown>(KEYS.reviews, null);
  if (!Array.isArray(stored)) return [];
  return stored
    .filter((entry): entry is Review => Boolean(entry) && typeof entry === 'object' && typeof (entry as Review).id === 'string')
    .map((entry) => ({
      ...entry,
      demo: true as const,
      mine: true,
      rating: Math.min(5, Math.max(1, Math.round(entry.rating))),
    }));
}

function readRoute(): RouteState {
  try {
    if (typeof window === 'undefined') return { screen: 'splash' };
    const raw = window.sessionStorage.getItem(ROUTE_KEY);
    if (!raw) return { screen: 'splash' };
    const parsed = JSON.parse(raw) as Partial<RouteState>;
    if (parsed && typeof parsed.screen === 'string' && VALID_SCREENS.includes(parsed.screen)) {
      return {
        screen: parsed.screen,
        requestId: typeof parsed.requestId === 'string' ? parsed.requestId : undefined,
        fromSubmit: false,
      };
    }
  } catch {
    // Ignore unavailable session storage.
  }
  return { screen: 'splash' };
}

export interface UndoState {
  token: number;
  messageKey: TranslationKey;
  expiresAt: number;
  restore: () => void;
}

interface AppContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
  route: RouteState;
  navigate: (route: RouteState) => void;
  qrPharmacy: Pharmacy;
  profile: Profile;
  setProfile: (profile: Profile) => void;
  notifications: boolean;
  setNotifications: (enabled: boolean) => void;
  soundOn: boolean;
  setSoundOn: (enabled: boolean) => void;
  playSuccess: () => void;
  requests: RequestRecord[];
  addRequest: (request: RequestRecord) => void;
  updateRequestResponse: (id: string, response: ShopResponse) => void;
  markPaid: (id: string) => void;
  markReady: (id: string) => void;
  markCollected: (id: string) => void;
  reviews: Review[];
  addReview: (input: { requestId: string; rating: number; text: string }) => void;
  deleteRequest: (id: string) => void;
  removePrescriptionPreview: (id: string) => void;
  deleteProfileData: () => void;
  deleteAccount: () => void;
  undo: UndoState | null;
  clearUndo: (token?: number) => void;
  resetDemo: () => void;
  signOut: () => void;
  toast: string | null;
  showToast: (message: string) => void;
  profileMenuOpen: boolean;
  setProfileMenuOpen: (open: boolean) => void;
  ready: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

function readLocale(): Locale {
  const stored = readStorage<string>(KEYS.language, DEFAULT_LOCALE);
  if (stored === 'en-IN') return DEFAULT_LOCALE;
  if (stored === 'hi-Latn' || stored === 'hi-IN' || stored === 'en-US') return stored;
  return DEFAULT_LOCALE;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readLocale);
  const [route, setRoute] = useState<RouteState>(readRoute);
  const [ready, setReady] = useState(false);
  const [profile, setProfileState] = useState<Profile>(() =>
    readStorage<Profile>(KEYS.profile, { name: '', phone: '' }),
  );
  const [notifications, setNotificationsState] = useState<boolean>(() =>
    readStorage<boolean>(KEYS.notifications, false),
  );
  const [soundOn, setSoundOnState] = useState<boolean>(() => readStorage<boolean>(KEYS.sound, true));
  const [requests, setRequests] = useState<RequestRecord[]>(readRequests);
  const [ownReviews, setOwnReviews] = useState<Review[]>(readReviews);
  const [qrPharmacy] = useState<Pharmacy>(() => getQrPharmacy());
  const [toast, setToast] = useState<string | null>(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [undo, setUndo] = useState<UndoState | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const undoTimer = useRef<number | undefined>(undefined);
  const undoToken = useRef(0);

  useEffect(() => {
    document.documentElement.lang = locale;
    writeStorage(KEYS.language, locale);
  }, [locale]);

  useEffect(() => {
    writeStorage(KEYS.profile, profile);
  }, [profile]);

  useEffect(() => {
    writeStorage(KEYS.notifications, notifications);
  }, [notifications]);

  useEffect(() => {
    writeStorage(KEYS.sound, soundOn);
  }, [soundOn]);

  useEffect(() => {
    writeStorage(KEYS.requests, requests);
  }, [requests]);

  useEffect(() => {
    writeStorage(KEYS.reviews, ownReviews);
  }, [ownReviews]);

  useEffect(() => {
    if (route.screen === 'splash') return;
    try {
      window.sessionStorage.setItem(
        ROUTE_KEY,
        JSON.stringify({ screen: route.screen, requestId: route.requestId }),
      );
    } catch {
      // Session storage is optional.
    }
  }, [route]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setReady(true), reduced ? 350 : 650);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (route.screen === 'confirmation' || route.screen === 'payment') {
      const exists = !route.requestId || requests.some((request) => request.id === route.requestId);
      if (!exists) {
        setRoute({ screen: 'requests' });
      }
    }
  }, [ready, route, requests]);

  useEffect(
    () => () => {
      window.clearTimeout(toastTimer.current);
      window.clearTimeout(undoTimer.current);
    },
    [],
  );

  const t = useCallback(
    (key: TranslationKey, vars?: Record<string, string | number>) => translate(locale, key, vars),
    [locale],
  );

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const navigate = useCallback((next: RouteState) => {
    setRoute(next);
    setProfileMenuOpen(false);
    window.setTimeout(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }, 0);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const setProfile = useCallback((next: Profile) => {
    setProfileState(next);
  }, []);

  const setNotifications = useCallback((enabled: boolean) => {
    setNotificationsState(enabled);
  }, []);

  const setSoundOn = useCallback((enabled: boolean) => {
    setSoundOnState(enabled);
  }, []);

  const playSuccess = useCallback(() => {
    if (soundOn) playSuccessSound();
  }, [soundOn]);

  const pushUndo = useCallback((messageKey: TranslationKey, restore: () => void) => {
    window.clearTimeout(undoTimer.current);
    undoToken.current += 1;
    const token = undoToken.current;
    setUndo({ token, messageKey, expiresAt: Date.now() + 60000, restore });
    undoTimer.current = window.setTimeout(() => {
      setUndo((current) => (current && current.token === token ? null : current));
    }, 60000);
  }, []);

  const clearUndo = useCallback((token?: number) => {
    setUndo((current) => {
      if (!current) return current;
      if (token !== undefined && current.token !== token) return current;
      window.clearTimeout(undoTimer.current);
      return null;
    });
  }, []);

  const addRequest = useCallback((request: RequestRecord) => {
    setRequests((current) => [request, ...current]);
  }, []);

  const updateRequestResponse = useCallback((id: string, response: ShopResponse) => {
    setRequests((current) =>
      current.map((request) => {
        if (request.id !== id || request.paymentDone) return request;
        const next: RequestRecord = { ...request, response };
        if (response === 'available') {
          next.items = confirmItems(request);
        }
        return next;
      }),
    );
  }, []);

  const markPaid = useCallback((id: string) => {
    setRequests((current) =>
      current.map((request) => {
        if (request.id !== id || request.response !== 'available' || request.paymentDone) {
          return request;
        }
        return {
          ...request,
          items: confirmItems(request),
          paymentDone: true,
          stage: 'preparing',
          pickupCode: request.pickupCode ?? generatePickupCode(request.id),
        };
      }),
    );
  }, []);

  const markReady = useCallback((id: string) => {
    setRequests((current) =>
      current.map((request) =>
        request.id === id && request.paymentDone && request.stage === 'preparing'
          ? { ...request, stage: 'ready' }
          : request,
      ),
    );
  }, []);

  const markCollected = useCallback((id: string) => {
    setRequests((current) =>
      current.map((request) =>
        request.id === id && request.paymentDone && request.stage === 'ready'
          ? { ...request, stage: 'collected' }
          : request,
      ),
    );
  }, []);

  const addReview = useCallback(
    (input: { requestId: string; rating: number; text: string }) => {
      const request = requests.find((entry) => entry.id === input.requestId);
      if (!request || request.stage !== 'collected' || request.reviewed) return;
      const rating = Math.min(5, Math.max(1, Math.round(input.rating)));
      const reviewId = `demo-mine-${Date.now()}`;
      const review: Review = {
        id: reviewId,
        author: profile.name.trim() || translate(locale, 'reviewAuthorYou'),
        rating,
        text: input.text.trim(),
        date: new Date().toISOString(),
        demo: true,
        mine: true,
        pharmacyId: request.pharmacyId,
      };
      setOwnReviews((current) => [review, ...current]);
      setRequests((current) =>
        current.map((entry) =>
          entry.id === input.requestId ? { ...entry, reviewed: true, reviewId } : entry,
        ),
      );
      playSuccess();
    },
    [locale, playSuccess, profile.name, requests],
  );

  const reviews = useMemo(() => sortReviews([...ownReviews, ...demoReviews]), [ownReviews]);

  const deleteRequest = useCallback(
    (id: string) => {
      const target = requests.find((entry) => entry.id === id);
      if (!target) return;
      const index = requests.findIndex((entry) => entry.id === id);
      setRequests((current) => current.filter((entry) => entry.id !== id));
      pushUndo('requestDeleted', () => {
        setRequests((current) => {
          if (current.some((entry) => entry.id === id)) return current;
          const next = [...current];
          next.splice(Math.min(index, next.length), 0, target);
          return next;
        });
        showToast(t('undoDone'));
      });
    },
    [pushUndo, requests, showToast, t],
  );

  const removePrescriptionPreview = useCallback(
    (id: string) => {
      const target = requests.find((entry) => entry.id === id && entry.sampleImage);
      if (!target || !target.sampleImage) return;
      const previousImage = target.sampleImage;
      setRequests((current) =>
        current.map((entry) => (entry.id === id ? { ...entry, sampleImage: undefined } : entry)),
      );
      pushUndo('previewRemoved', () => {
        setRequests((current) =>
          current.map((entry) =>
            entry.id === id && !entry.sampleImage ? { ...entry, sampleImage: previousImage } : entry,
          ),
        );
        showToast(t('undoDone'));
      });
    },
    [pushUndo, requests, showToast, t],
  );

  const deleteProfileData = useCallback(() => {
    if (!profile.name.trim() && !profile.phone.trim()) return;
    const snapshot = profile;
    setProfileState({ name: '', phone: '' });
    pushUndo('profileDataDeleted', () => {
      setProfileState(snapshot);
      showToast(t('undoDone'));
    });
  }, [profile, pushUndo, showToast, t]);

  const deleteAccount = useCallback(() => {
    const profileSnapshot = profile;
    const requestsSnapshot = requests;
    setProfileState({ name: '', phone: '' });
    setRequests([]);
    pushUndo('accountDeleted', () => {
      setProfileState(profileSnapshot);
      setRequests(requestsSnapshot);
      showToast(t('undoDone'));
    });
  }, [profile, pushUndo, requests, showToast, t]);

  const resetDemo = useCallback(() => {
    const seeds = createSeedRequests();
    setRequests(seeds);
    writeStorage(KEYS.requests, seeds);
    const emptyProfile = { name: '', phone: '' };
    setProfileState(emptyProfile);
    writeStorage(KEYS.profile, emptyProfile);
    setNotificationsState(false);
    writeStorage(KEYS.notifications, false);
    setOwnReviews([]);
    writeStorage(KEYS.reviews, []);
    setUndo(null);
    window.clearTimeout(undoTimer.current);
  }, []);

  const signOut = useCallback(() => {
    const emptyProfile = { name: '', phone: '' };
    setProfileState(emptyProfile);
    writeStorage(KEYS.profile, emptyProfile);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      locale,
      setLocale,
      t,
      route,
      navigate,
      qrPharmacy,
      profile,
      setProfile,
      notifications,
      setNotifications,
      soundOn,
      setSoundOn,
      playSuccess,
      requests,
      addRequest,
      updateRequestResponse,
      markPaid,
      markReady,
      markCollected,
      reviews,
      addReview,
      deleteRequest,
      removePrescriptionPreview,
      deleteProfileData,
      deleteAccount,
      undo,
      clearUndo,
      resetDemo,
      signOut,
      toast,
      showToast,
      profileMenuOpen,
      setProfileMenuOpen,
      ready,
    }),
    [
      locale,
      setLocale,
      t,
      route,
      navigate,
      qrPharmacy,
      profile,
      setProfile,
      notifications,
      setNotifications,
      soundOn,
      setSoundOn,
      playSuccess,
      requests,
      addRequest,
      updateRequestResponse,
      markPaid,
      markReady,
      markCollected,
      reviews,
      addReview,
      deleteRequest,
      removePrescriptionPreview,
      deleteProfileData,
      deleteAccount,
      undo,
      clearUndo,
      resetDemo,
      signOut,
      toast,
      showToast,
      profileMenuOpen,
      ready,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside AppProvider');
  return context;
}
