import { useMemo, useState } from 'react';

type Section = 'overview' | 'shops' | 'requests';
type DemoStatus = 'pending' | 'available' | 'unavailable' | 'tomorrow';

interface Shop {
  id: string;
  name: string;
  area: string;
  owner: string;
  hours: string;
  phone: string;
  qrSlug: string;
}

interface AdminRequest {
  id: string;
  kind: 'medicine' | 'prescription';
  customer: string;
  pharmacy: string;
  item: string;
  date: string;
  status: DemoStatus;
}

const shops: Shop[] = [
  {
    id: 'sunrise',
    name: 'Sunrise Medicals',
    area: 'Bandra West',
    owner: 'Rakesh Sharma',
    hours: '6:30 AM – 11:00 PM',
    phone: '+91 98200 41001',
    qrSlug: 'sunrise',
  },
  {
    id: 'greenleaf',
    name: 'GreenLeaf Pharmacy',
    area: 'Khar West',
    owner: 'Neha Kulkarni',
    hours: '24 hours (demo)',
    phone: '+91 98200 41002',
    qrSlug: 'greenleaf',
  },
  {
    id: 'citycare',
    name: 'CityCare Chemist',
    area: 'Santacruz West',
    owner: 'Imran Shaikh',
    hours: '24 hours (demo)',
    phone: '+91 98200 41003',
    qrSlug: 'citycare',
  },
  {
    id: 'wellbeing',
    name: 'Wellbeing Drugstore',
    area: 'Khar Danda',
    owner: 'Not listed (demo)',
    hours: '9:00 AM – 8:00 PM',
    phone: '+91 98200 41004',
    qrSlug: 'wellbeing',
  },
  {
    id: 'aaram',
    name: 'Aaram Pharmacy',
    area: 'Bandra East',
    owner: 'Sunita Desai',
    hours: '8:00 AM – 10:30 PM',
    phone: '+91 98200 41005',
    qrSlug: 'aaram',
  },
];

const requests: AdminRequest[] = [
  {
    id: 'DS-261221-1042',
    kind: 'medicine',
    customer: 'Riya (demo)',
    pharmacy: 'Sunrise Medicals',
    item: 'Paracetamol 500 mg × 2',
    date: '21 Dec 2026',
    status: 'pending',
  },
  {
    id: 'DS-261221-0985',
    kind: 'prescription',
    customer: 'Aman (demo)',
    pharmacy: 'Sunrise Medicals',
    item: 'Sample prescription image',
    date: '21 Dec 2026',
    status: 'pending',
  },
  {
    id: 'DS-261220-0841',
    kind: 'medicine',
    customer: 'Kavya (demo)',
    pharmacy: 'GreenLeaf Pharmacy',
    item: 'ORS Powder × 1',
    date: '20 Dec 2026',
    status: 'available',
  },
  {
    id: 'DS-261220-0612',
    kind: 'medicine',
    customer: 'Dev (demo)',
    pharmacy: 'CityCare Chemist',
    item: 'Cough Syrup × 1',
    date: '20 Dec 2026',
    status: 'unavailable',
  },
  {
    id: 'DS-261219-0420',
    kind: 'medicine',
    customer: 'Meera (demo)',
    pharmacy: 'Sunrise Medicals',
    item: 'Vitamin D3 × 1',
    date: '19 Dec 2026',
    status: 'tomorrow',
  },
  {
    id: 'DS-261218-0318',
    kind: 'prescription',
    customer: 'Arjun (demo)',
    pharmacy: 'Aaram Pharmacy',
    item: 'Sample prescription image',
    date: '18 Dec 2026',
    status: 'available',
  },
  {
    id: 'DS-261218-0204',
    kind: 'medicine',
    customer: 'Sara (demo)',
    pharmacy: 'Wellbeing Drugstore',
    item: 'Cetirizine 10 mg × 1',
    date: '18 Dec 2026',
    status: 'unavailable',
  },
  {
    id: 'DS-261217-0112',
    kind: 'medicine',
    customer: 'Vikram (demo)',
    pharmacy: 'GreenLeaf Pharmacy',
    item: 'Metformin 500 mg × 2',
    date: '17 Dec 2026',
    status: 'available',
  },
];

const statusText: Record<DemoStatus, string> = {
  pending: 'Pending (demo)',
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

const weekly = [
  { day: 'Mon', value: 4 },
  { day: 'Tue', value: 6 },
  { day: 'Wed', value: 3 },
  { day: 'Thu', value: 8 },
  { day: 'Fri', value: 7 },
  { day: 'Sat', value: 10 },
  { day: 'Sun', value: 5 },
];

function Icon({ name }: { name: 'overview' | 'shops' | 'requests' }) {
  if (name === 'overview') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="2" />
      </svg>
    );
  }
  if (name === 'shops') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 9.5 5.6 4h12.8L20 9.5" />
        <path d="M5 9.5V20h14V9.5M9.5 20v-6h5v6" />
        <path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="4" width="14" height="17" rx="3" />
      <path d="M9 9h6M9 13h6M9 17h3.5" />
    </svg>
  );
}

function App() {
  const [section, setSection] = useState<Section>('overview');
  const [shopQuery, setShopQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | DemoStatus>('all');

  const pending = requests.filter((request) => request.status === 'pending').length;
  const responded = requests.length - pending;

  const filteredShops = useMemo(() => {
    const term = shopQuery.trim().toLowerCase();
    if (!term) return shops;
    return shops.filter(
      (shop) =>
        shop.name.toLowerCase().includes(term) ||
        shop.area.toLowerCase().includes(term) ||
        shop.owner.toLowerCase().includes(term),
    );
  }, [shopQuery]);

  const filteredRequests = useMemo(
    () =>
      requests.filter((request) =>
        statusFilter === 'all' ? true : request.status === statusFilter,
      ),
    [statusFilter],
  );

  const maxWeekly = Math.max(...weekly.map((item) => item.value));

  return (
    <div className="admin-app">
      <aside className="sidebar">
        <div className="brand">
          <img
            src={`${import.meta.env.BASE_URL}icons/logo.svg`}
            width={38}
            height={38}
            alt=""
            className="logo"
          />
          <div className="brand-text">
            <strong>DawaSaathi</strong>
            <span>Admin panel · Demo</span>
          </div>
        </div>

        <nav className="side-nav" aria-label="Admin sections">
          {(
            [
              ['overview', 'Overview'],
              ['shops', 'Shops'],
              ['requests', 'Demo requests'],
            ] as [Section, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={section === key ? 'is-active' : ''}
              onClick={() => setSection(key)}
            >
              <Icon name={key} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-note">
          <span className="demo-pill">Demo data — not live</span>
          <p>
            Fictional shops, owners and requests. No backend, accounts, notifications or live
            availability.
          </p>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div>
            <span className="eyebrow">MDS DawaSaathi · Admin demo</span>
            <h1>
              {section === 'overview'
                ? 'Overview'
                : section === 'shops'
                  ? 'Shops'
                  : 'Demo requests'}
            </h1>
          </div>
          <span className="admin-chip">Admin demo</span>
        </header>

        <main className="content">
          {section === 'overview' && (
            <>
              <div className="notice">
                <strong>Demo only.</strong> All figures, pharmacies and requests on this page are
                fictional sample data for a presentation. Nothing is connected to a real system.
              </div>

              <section className="stats">
                <div className="stat-card">
                  <span>Demo shops</span>
                  <strong>{shops.length}</strong>
                  <small>Fictional pharmacy records</small>
                </div>
                <div className="stat-card">
                  <span>Demo requests</span>
                  <strong>{requests.length}</strong>
                  <small>Sample customer requests</small>
                </div>
                <div className="stat-card">
                  <span>Pending (demo)</span>
                  <strong>{pending}</strong>
                  <small>Awaiting sample response</small>
                </div>
                <div className="stat-card accent">
                  <span>Sample responses</span>
                  <strong>{responded}</strong>
                  <small>Preset demo statuses</small>
                </div>
              </section>

              <div className="grid-two">
                <section className="panel">
                  <div className="panel-head">
                    <div>
                      <h2>Demo requests per day</h2>
                      <p>Fictional sample activity for the last 7 days.</p>
                    </div>
                    <span className="demo-pill">Sample chart</span>
                  </div>
                  <div className="bar-chart" aria-hidden="true">
                    {weekly.map((item) => (
                      <div key={item.day} className="bar-col">
                        <div className="bar-track">
                          <div
                            className="bar-fill"
                            style={{ height: `${Math.max(10, (item.value / maxWeekly) * 100)}%` }}
                          />
                        </div>
                        <span>{item.day}</span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="panel">
                  <div className="panel-head">
                    <div>
                      <h2>Latest demo requests</h2>
                      <p>Preset sample entries from the customer demo.</p>
                    </div>
                  </div>
                  <ul className="recent-list">
                    {requests.slice(0, 5).map((request) => (
                      <li key={request.id}>
                        <div className="recent-main">
                          <strong>{request.item}</strong>
                          <span>
                            {request.customer} · {request.pharmacy}
                          </span>
                        </div>
                        <span className={`pill tone-${statusTone[request.status]}`}>
                          {statusText[request.status]}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <section className="panel">
                <div className="panel-head">
                  <div>
                    <h2>Demo shop snapshot</h2>
                    <p>Each fictional pharmacy has its own QR slug for the customer demo.</p>
                  </div>
                  <button type="button" className="btn btn-secondary" onClick={() => setSection('shops')}>
                    View all shops
                  </button>
                </div>
                <p className="table-hint">Scroll sideways to see all columns →</p>
                <div className="table-wrap" tabIndex={0} role="region" aria-label="Demo table, scrolls sideways">
                  <table>
                    <thead>
                      <tr>
                        <th>Pharmacy</th>
                        <th>Area</th>
                        <th>Owner</th>
                        <th>Demo hours</th>
                        <th>QR slug</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shops.map((shop) => (
                        <tr key={shop.id}>
                          <td>
                            <strong>{shop.name}</strong>
                          </td>
                          <td>{shop.area}</td>
                          <td>{shop.owner}</td>
                          <td>{shop.hours}</td>
                          <td>
                            <code>{shop.qrSlug}</code>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}

          {section === 'shops' && (
            <section className="panel">
              <div className="panel-head">
                <div>
                  <h2>Fictional shops ({filteredShops.length})</h2>
                  <p>Search the demo pharmacy list. No real shop is represented.</p>
                </div>
                <label className="search-field">
                  <span className="sr-only">Search demo shops</span>
                  <input
                    type="search"
                    value={shopQuery}
                    onChange={(event) => setShopQuery(event.target.value)}
                    placeholder="Search name, area or owner"
                  />
                </label>
              </div>
              <p className="table-hint">Scroll sideways to see all columns →</p>
                <div className="table-wrap" tabIndex={0} role="region" aria-label="Demo table, scrolls sideways">
                <table>
                  <thead>
                    <tr>
                      <th>Pharmacy</th>
                      <th>Area</th>
                      <th>Owner</th>
                      <th>Phone (fictional)</th>
                      <th>Demo hours</th>
                      <th>QR slug</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredShops.map((shop) => (
                      <tr key={shop.id}>
                        <td>
                          <strong>{shop.name}</strong>
                        </td>
                        <td>{shop.area}</td>
                        <td>{shop.owner}</td>
                        <td>{shop.phone}</td>
                        <td>{shop.hours}</td>
                        <td>
                          <code>{shop.qrSlug}</code>
                        </td>
                      </tr>
                    ))}
                    {filteredShops.length === 0 && (
                      <tr>
                        <td colSpan={6} className="empty-cell">
                          No demo shops match this search.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {section === 'requests' && (
            <section className="panel">
              <div className="panel-head">
                <div>
                  <h2>Sample request log ({filteredRequests.length})</h2>
                  <p>
                    These statuses are preset demo responses — not live medicine availability.
                  </p>
                </div>
                <label className="select-field">
                  <span>Filter by demo status</span>
                  <select
                    value={statusFilter}
                    onChange={(event) =>
                      setStatusFilter(event.target.value as 'all' | DemoStatus)
                    }
                  >
                    <option value="all">All</option>
                    <option value="pending">Pending (demo)</option>
                    <option value="available">Available</option>
                    <option value="unavailable">Not available</option>
                    <option value="tomorrow">Expected tomorrow</option>
                  </select>
                </label>
              </div>
              <p className="table-hint">Scroll sideways to see all columns →</p>
                <div className="table-wrap" tabIndex={0} role="region" aria-label="Demo table, scrolls sideways">
                <table>
                  <thead>
                    <tr>
                      <th>Request number</th>
                      <th>Type</th>
                      <th>Customer (demo)</th>
                      <th>Pharmacy</th>
                      <th>Item</th>
                      <th>Date</th>
                      <th>Status (demo)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRequests.map((request) => (
                      <tr key={request.id}>
                        <td>
                          <code>{request.id}</code>
                        </td>
                        <td>{request.kind === 'medicine' ? 'Medicine' : 'Prescription'}</td>
                        <td>{request.customer}</td>
                        <td>{request.pharmacy}</td>
                        <td>{request.item}</td>
                        <td>{request.date}</td>
                        <td>
                          <span className={`pill tone-${statusTone[request.status]}`}>
                            {statusText[request.status]}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {filteredRequests.length === 0 && (
                      <tr>
                        <td colSpan={7} className="empty-cell">
                          No demo requests match this filter.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </main>

        <footer className="footer">
          MDS DawaSaathi admin panel demo · Fictional data · No backend or real pharmacy data
        </footer>
      </div>
    </div>
  );
}

export default App;
