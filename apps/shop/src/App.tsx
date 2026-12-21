import { useEffect, useMemo, useRef, useState } from 'react';

type DemoStatus = 'pending' | 'available' | 'unavailable' | 'tomorrow';
type Tab = 'requests' | 'profile' | 'qr';

interface ShopRequest {
  id: string;
  customer: string;
  kind: 'medicine' | 'prescription';
  item: string;
  detail: string;
  note: string;
  received: string;
  status: DemoStatus;
}

const STORAGE_KEY = 'dawasaathi.shop.demo.requests.v1';

const seedRequests: ShopRequest[] = [
  {
    id: 'DS-261221-1042',
    customer: 'Riya (demo)',
    kind: 'medicine',
    item: 'Paracetamol 500 mg',
    detail: 'Quantity: 2',
    note: 'Prefer 500 mg tablets',
    received: 'Today, 10:42 AM',
    status: 'pending',
  },
  {
    id: 'DS-261221-0985',
    customer: 'Aman (demo)',
    kind: 'prescription',
    item: 'Sample prescription image',
    detail: 'Medicine strips sample',
    note: 'Please check the dosage shown on the sample',
    received: 'Today, 10:15 AM',
    status: 'pending',
  },
  {
    id: 'DS-261220-0841',
    customer: 'Kavya (demo)',
    kind: 'medicine',
    item: 'ORS Powder',
    detail: 'Quantity: 1',
    note: 'No note added',
    received: 'Yesterday, 6:40 PM',
    status: 'available',
  },
  {
    id: 'DS-261220-0612',
    customer: 'Dev (demo)',
    kind: 'medicine',
    item: 'Cough Syrup (Demo)',
    detail: 'Quantity: 1',
    note: 'Prefer a sugar-free option if available',
    received: 'Yesterday, 4:05 PM',
    status: 'unavailable',
  },
  {
    id: 'DS-261219-0420',
    customer: 'Meera (demo)',
    kind: 'medicine',
    item: 'Vitamin D3 60,000 IU',
    detail: 'Quantity: 1',
    note: 'Will collect in the evening',
    received: '19 Dec, 11:20 AM',
    status: 'tomorrow',
  },
];

function readRequests(): ShopRequest[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedRequests;
    const parsed = JSON.parse(raw) as ShopRequest[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : seedRequests;
  } catch {
    return seedRequests;
  }
}

const statusLabels: Record<DemoStatus, string> = {
  pending: 'Awaiting response (demo)',
  available: 'Available',
  unavailable: 'Not available',
  tomorrow: 'Expected tomorrow',
};

const statusTone: Record<DemoStatus, string> = {
  pending: 'amber',
  available: 'green',
  unavailable: 'red',
  tomorrow: 'blue',
};

function Logo({ size = 38 }: { size?: number }) {
  return <img src={`${import.meta.env.BASE_URL}icons/logo.svg`} width={size} height={size} alt="" className="logo" />;
}

function DemoQr() {
  const size = 25;
  const modules = useMemo(() => {
    const cells: { x: number; y: number }[] = [];
    const finderOrigins = [
      [0, 0],
      [0, size - 7],
      [size - 7, 0],
    ];

    const isFinderArea = (row: number, col: number) =>
      finderOrigins.some(
        ([r, c]) => row >= r - 1 && row <= r + 7 && col >= c - 1 && col <= c + 7,
      );

    const finderValue = (row: number, col: number): boolean | null => {
      for (const [r, c] of finderOrigins) {
        if (row >= r && row < r + 7 && col >= c && col < c + 7) {
          const rr = row - r;
          const cc = col - c;
          const border = rr === 0 || rr === 6 || cc === 0 || cc === 6;
          const core = rr >= 2 && rr <= 4 && cc >= 2 && cc <= 4;
          return border || core;
        }
      }
      return null;
    };

    for (let row = 0; row < size; row += 1) {
      for (let col = 0; col < size; col += 1) {
        const finder = finderValue(row, col);
        if (finder !== null) {
          if (finder) cells.push({ x: col, y: row });
          continue;
        }
        if (isFinderArea(row, col)) continue;
        const value = (row * 13 + col * 7 + row * col * 3 + (row + col) * 5) % 7;
        if (value < 3) cells.push({ x: col, y: row });
      }
    }
    return cells;
  }, []);

  return (
    <svg
      className="qr-svg"
      viewBox={`-2 -2 ${size + 4} ${size + 4}`}
      role="img"
      aria-label="Decorative demo QR code — not linked to a live shop"
    >
      <rect x="-2" y="-2" width={size + 4} height={size + 4} rx="1.5" fill="#ffffff" />
      {modules.map((cell) => (
        <rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x}
          y={cell.y}
          width="1"
          height="1"
          rx="0.18"
          fill="#0f3d2e"
        />
      ))}
    </svg>
  );
}

function App() {
  const [tab, setTab] = useState<Tab>('requests');
  const [requests, setRequests] = useState<ShopRequest[]>(() => readRequests());
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const [profile, setProfile] = useState({
    name: 'Sunrise Medicals',
    owner: 'Rakesh Sharma',
    phone: '+91 98200 41001',
    address: 'Shop 4, Hill Road, Bandra West, Mumbai 400050',
    hours: '6:30 AM – 11:00 PM',
  });
  const [profileDraft, setProfileDraft] = useState(profile);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
    } catch {
      // Demo still works in memory if storage is unavailable.
    }
  }, [requests]);

  useEffect(
    () => () => {
      window.clearTimeout(toastTimer.current);
    },
    [],
  );

  const showToast = (message: string) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2500);
  };

  const updateStatus = (id: string, status: DemoStatus) => {
    setRequests((current) =>
      current.map((request) => (request.id === id ? { ...request, status } : request)),
    );
    showToast('Demo response saved locally — not sent to the customer.');
  };

  const resetDemo = () => {
    setRequests(seedRequests);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    showToast('Shop demo requests reset.');
  };

  const handleProfileSave = () => {
    setProfile(profileDraft);
    showToast('Store profile saved locally for this demo.');
  };

  const pendingCount = requests.filter((request) => request.status === 'pending').length;
  const answeredCount = requests.filter((request) => request.status !== 'pending').length;

  return (
    <div className="shop-app">
      <header className="topbar">
        <div className="brand">
          <Logo />
          <div className="brand-text">
            <strong>DawaSaathi</strong>
            <span>Shop panel · Demo</span>
          </div>
        </div>
        <div className="topbar-right">
          <span className="demo-badge">Demo data — not live</span>
          <span className="shop-chip">{profile.name}</span>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div>
            <span className="eyebrow">Medical shop owner view</span>
            <h1>Shop Panel Demo</h1>
            <p>
              A fictional counter view for a pharmacy owner. Preview how demo medicine and
              prescription requests would appear and how a shop might respond. Nothing here is
              connected to a real customer, pharmacy or backend.
            </p>
          </div>
          <button type="button" className="btn btn-secondary" onClick={resetDemo}>
            Reset demo requests
          </button>
        </section>

        <div className="notice">
          <strong>Demo only.</strong> All customers, requests, responses and store details are
          fictional. Responses stay in this browser and are never sent anywhere.
        </div>

        <section className="stats">
          <div className="stat-card">
            <span>Total demo requests</span>
            <strong>{requests.length}</strong>
            <small>Fictional counter inbox</small>
          </div>
          <div className="stat-card">
            <span>Awaiting response</span>
            <strong>{pendingCount}</strong>
            <small>Pending demo items</small>
          </div>
          <div className="stat-card">
            <span>Responses previewed</span>
            <strong>{answeredCount}</strong>
            <small>Saved on this device only</small>
          </div>
          <div className="stat-card accent">
            <span>Store status (demo)</span>
            <strong>Open</strong>
            <small>{profile.hours}</small>
          </div>
        </section>

        <nav className="tabs" aria-label="Shop panel sections">
          <button
            type="button"
            className={tab === 'requests' ? 'is-active' : ''}
            onClick={() => setTab('requests')}
          >
            Requests
          </button>
          <button
            type="button"
            className={tab === 'profile' ? 'is-active' : ''}
            onClick={() => setTab('profile')}
          >
            Store profile
          </button>
          <button
            type="button"
            className={tab === 'qr' ? 'is-active' : ''}
            onClick={() => setTab('qr')}
          >
            Shop QR
          </button>
        </nav>

        {tab === 'requests' && (
          <section className="request-grid">
            {requests.map((request) => (
              <article key={request.id} className="card request-card">
                <div className="request-head">
                  <div>
                    <span className={`kind-pill kind-${request.kind}`}>
                      {request.kind === 'medicine' ? 'Medicine request' : 'Prescription request'}
                    </span>
                    <h2>{request.item}</h2>
                  </div>
                  <span className={`status-pill tone-${statusTone[request.status]}`}>
                    {statusLabels[request.status]}
                  </span>
                </div>

                <div className="request-meta">
                  <span>{request.customer}</span>
                  <span>{request.received}</span>
                  <span>{request.detail}</span>
                </div>

                <p className="request-note">{request.note}</p>

                <div className="response-block">
                  <span className="response-label">Choose a demo response</span>
                  <div className="response-buttons">
                    {(
                      [
                        ['available', 'Available'],
                        ['unavailable', 'Not available'],
                        ['tomorrow', 'Expected tomorrow'],
                      ] as [DemoStatus, string][]
                    ).map(([status, label]) => (
                      <button
                        key={status}
                        type="button"
                        className={`response-btn tone-${statusTone[status]}${
                          request.status === status ? ' is-selected' : ''
                        }`}
                        aria-pressed={request.status === status}
                        onClick={() => updateStatus(request.id, status)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <p className="micro-note">
                    Demo response only. Saved on this device; the customer app is not updated.
                  </p>
                </div>

                <div className="request-foot">
                  <code>{request.id}</code>
                </div>
              </article>
            ))}
          </section>
        )}

        {tab === 'profile' && (
          <section className="profile-grid">
            <div className="card panel-card">
              <h2>Store profile (demo)</h2>
              <p className="panel-sub">
                Edit these fictional details to preview how shop information is shown. Changes stay
                in this browser only.
              </p>
              <div className="form-grid">
                <label>
                  <span>Pharmacy name</span>
                  <input
                    type="text"
                    value={profileDraft.name}
                    onChange={(event) =>
                      setProfileDraft({ ...profileDraft, name: event.target.value })
                    }
                  />
                </label>
                <label>
                  <span>Owner name</span>
                  <input
                    type="text"
                    value={profileDraft.owner}
                    onChange={(event) =>
                      setProfileDraft({ ...profileDraft, owner: event.target.value })
                    }
                  />
                </label>
                <label>
                  <span>Phone (fictional)</span>
                  <input
                    type="tel"
                    value={profileDraft.phone}
                    onChange={(event) =>
                      setProfileDraft({ ...profileDraft, phone: event.target.value })
                    }
                  />
                </label>
                <label>
                  <span>Opening hours (demo)</span>
                  <input
                    type="text"
                    value={profileDraft.hours}
                    onChange={(event) =>
                      setProfileDraft({ ...profileDraft, hours: event.target.value })
                    }
                  />
                </label>
                <label className="full">
                  <span>Address</span>
                  <textarea
                    rows={2}
                    value={profileDraft.address}
                    onChange={(event) =>
                      setProfileDraft({ ...profileDraft, address: event.target.value })
                    }
                  />
                </label>
              </div>
              <div className="panel-actions">
                <button type="button" className="btn btn-primary" onClick={handleProfileSave}>
                  Save demo profile
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setProfileDraft(profile)}
                >
                  Discard changes
                </button>
              </div>
            </div>

            <div className="card preview-card">
              <span className="preview-label">Customer-facing preview · Demo</span>
              <h2>{profile.name}</h2>
              <p className="preview-address">{profile.address}</p>
              <dl>
                <div>
                  <dt>Owner</dt>
                  <dd>{profile.owner}</dd>
                </div>
                <div>
                  <dt>Shop hours</dt>
                  <dd>{profile.hours}</dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>{profile.phone}</dd>
                </div>
              </dl>
              <span className="open-pill">Open now · demo</span>
              <p className="micro-note">
                Opening status displayed in the customer app is calculated from demo hours on the
                customer’s device.
              </p>
            </div>
          </section>
        )}

        {tab === 'qr' && (
          <section className="qr-grid">
            <div className="card qr-card">
              <div className="qr-wrap">
                <DemoQr />
              </div>
              <div>
                <span className="preview-label">Demo QR</span>
                <h2>{profile.name}</h2>
                <p className="panel-sub">
                  This is a decorative demo QR pattern, not a scannable code. The customer app reads
                  a demo shop from its URL query so that each pharmacy can have its own QR entry.
                </p>
              </div>
            </div>
            <div className="card panel-card">
              <h2>How the QR link works</h2>
              <p className="panel-sub">
                In a real deployment the QR would point to the customer panel with the shop’s demo
                slug, for example:
              </p>
              <pre className="code-block">{`/customer/?pharmacy=sunrise`}</pre>
              <ul className="check-list">
                <li>Each fictional pharmacy has its own slug.</li>
                <li>The QR-linked pharmacy always opens first on Home.</li>
                <li>Nearby shops are shown separately and never replace the QR pharmacy.</li>
                <li>No live QR belongs to a real shop in this demo.</li>
              </ul>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        MDS DawaSaathi shop panel demo · Fictional data · No backend, notifications or live
        availability
      </footer>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
