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
import type { Pharmacy, Profile, RequestRecord, RouteState, DemoStatus } from '../types';
import { getQrPharmacy } from '../data/pharmacies';
import { createSeedRequests } from '../data/requests';

const KEYS = {
  language: 'dawasaathi.customer.language.v1',
  profile: 'dawasaathi.customer.profile.v1',
  notifications: 'dawasaathi.customer.notifications.v1',
  requests: 'dawasaathi.customer.requests.v1',
};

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
  requests: RequestRecord[];
  addRequest: (request: RequestRecord) => void;
  updateRequestStatus: (id: string, status: DemoStatus) => void;
  resetDemo: () => void;
  signOut: () => void;
  toast: string | null;
  showToast: (message: string) => void;
  profileMenuOpen: boolean;
  setProfileMenuOpen: (open: boolean) => void;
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
  const [route, setRoute] = useState<RouteState>({ screen: 'splash' });
  const [profile, setProfileState] = useState<Profile>(() =>
    readStorage<Profile>(KEYS.profile, { name: '', phone: '' }),
  );
  const [notifications, setNotificationsState] = useState<boolean>(() =>
    readStorage<boolean>(KEYS.notifications, false),
  );
  const [requests, setRequests] = useState<RequestRecord[]>(() => {
    const stored = readStorage<RequestRecord[] | null>(KEYS.requests, null);
    if (Array.isArray(stored) && stored.length > 0) return stored;
    return createSeedRequests();
  });
  const [qrPharmacy] = useState<Pharmacy>(() => getQrPharmacy());
  const [toast, setToast] = useState<string | null>(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const toastTimer = useRef<number | undefined>(undefined);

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
    writeStorage(KEYS.requests, requests);
  }, [requests]);

  useEffect(
    () => () => {
      window.clearTimeout(toastTimer.current);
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

  const addRequest = useCallback((request: RequestRecord) => {
    setRequests((current) => [request, ...current]);
  }, []);

  const updateRequestStatus = useCallback((id: string, status: DemoStatus) => {
    setRequests((current) =>
      current.map((request) => (request.id === id ? { ...request, status } : request)),
    );
  }, []);

  const resetDemo = useCallback(() => {
    const seeds = createSeedRequests();
    setRequests(seeds);
    writeStorage(KEYS.requests, seeds);
    const emptyProfile = { name: '', phone: '' };
    setProfileState(emptyProfile);
    writeStorage(KEYS.profile, emptyProfile);
    setNotificationsState(false);
    writeStorage(KEYS.notifications, false);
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
      requests,
      addRequest,
      updateRequestStatus,
      resetDemo,
      signOut,
      toast,
      showToast,
      profileMenuOpen,
      setProfileMenuOpen,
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
      requests,
      addRequest,
      updateRequestStatus,
      resetDemo,
      signOut,
      toast,
      showToast,
      profileMenuOpen,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside AppProvider');
  return context;
}
