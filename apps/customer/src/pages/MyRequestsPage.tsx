import { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { Icon } from '../components/Icon';
import { StatusPill } from '../components/Pills';
import { asset } from '../utils';
import { findPharmacy } from '../data/pharmacies';
import { findSampleImage } from '../data/samples';
import { formatDate } from '../data/hours';

type Filter = 'all' | 'medicine' | 'prescription';

export function MyRequestsPage() {
  const { t, requests, navigate, locale, qrPharmacy } = useApp();
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = useMemo(
    () =>
      requests.filter((request) => (filter === 'all' ? true : request.kind === filter)),
    [requests, filter],
  );

  const filters: { id: Filter; labelKey: 'filterAll' | 'filterMedicine' | 'filterPrescription' }[] = [
    { id: 'all', labelKey: 'filterAll' },
    { id: 'medicine', labelKey: 'filterMedicine' },
    { id: 'prescription', labelKey: 'filterPrescription' },
  ];

  return (
    <div className="page with-nav">
      <Header variant="main" />

      <main className="page-content">
        <div className="page-heading">
          <span className="eyebrow">
            <Icon name="requests" size={15} />
            {t('demoShort')}
          </span>
          <h1>{t('requestsTitle')}</h1>
          <p>{t('requestsSubtitle')}</p>
        </div>

        <div className="info-banner compact">
          <Icon name="info" size={17} />
          <p>{t('requestsDemoNote')}</p>
        </div>

        <div className="filter-tabs" role="tablist" aria-label={t('requestsTitle')}>
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={filter === item.id}
              className={`filter-tab${filter === item.id ? ' is-selected' : ''}`}
              onClick={() => setFilter(item.id)}
            >
              {t(item.labelKey)}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="card empty-state">
            <span className="empty-icon">
              <Icon name="requests" size={26} />
            </span>
            <h2>{t('emptyTitle')}</h2>
            <p>{t('emptyBody')}</p>
            <button type="button" className="btn btn-primary" onClick={() => navigate({ screen: 'home' })}>
              {t('findMedicine')}
            </button>
          </div>
        ) : (
          <div className="request-list">
            {filtered.map((request) => {
              const pharmacy = findPharmacy(request.pharmacyId) ?? qrPharmacy;
              const sample = findSampleImage(request.sampleImage);
              return (
                <article key={request.id} className="card request-card">
                  <div className="request-card-top">
                    <span className={`request-type-icon kind-${request.kind}`}>
                      <Icon name={request.kind === 'medicine' ? 'pill' : 'prescription'} size={20} />
                    </span>
                    <div className="request-card-title">
                      <span className="request-kind">
                        {request.kind === 'medicine' ? t('typeMedicine') : t('typePrescription')}
                      </span>
                      <strong>
                        {request.kind === 'medicine'
                          ? request.medicineName
                          : sample
                            ? t(sample.labelKey)
                            : t('typePrescription')}
                      </strong>
                    </div>
                    <StatusPill status={request.status} />
                  </div>

                  <div className="request-card-meta">
                    <span>
                      <Icon name="qr" size={14} />
                      {pharmacy.name}
                    </span>
                    <span>
                      <Icon name="clock" size={14} />
                      {formatDate(request.createdAt, locale)}
                    </span>
                  </div>

                  {request.kind === 'medicine' && (
                    <div className="request-card-detail">
                      {t('quantitySummary')}: {request.quantity}
                      {request.note ? ` · ${request.note}` : ''}
                    </div>
                  )}
                  {request.kind === 'prescription' && sample && (
                    <div className="request-card-sample">
                      <img src={asset(sample.src)} alt={t(sample.labelKey)} loading="lazy" />
                      <span>{request.note || t('sampleBadge')}</span>
                    </div>
                  )}

                  <div className="request-card-foot">
                    <span className="request-id">{request.id}</span>
                    <button
                      type="button"
                      className="btn btn-secondary btn-small"
                      onClick={() =>
                        navigate({ screen: 'confirmation', requestId: request.id, fromSubmit: false })
                      }
                    >
                      {t('reopen')}
                      <Icon name="chevronRight" size={15} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="page-footnote">{t('sampleResponseNote')}</p>
      </main>
    </div>
  );
}
