import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { Icon, type IconName } from '../components/Icon';
import { StatusPill } from '../components/Pills';
import { asset } from '../utils';
import { findPharmacy } from '../data/pharmacies';
import { findSampleImage } from '../data/samples';
import { formatDate } from '../data/hours';
import type { DemoStatus } from '../types';

const responseOptions: {
  status: DemoStatus;
  titleKey: 'statusAvailable' | 'statusUnavailable' | 'statusTomorrow';
  descKey: 'responseAvailableDesc' | 'responseUnavailableDesc' | 'responseTomorrowDesc';
  icon: IconName;
}[] = [
  {
    status: 'available',
    titleKey: 'statusAvailable',
    descKey: 'responseAvailableDesc',
    icon: 'check',
  },
  {
    status: 'unavailable',
    titleKey: 'statusUnavailable',
    descKey: 'responseUnavailableDesc',
    icon: 'close',
  },
  {
    status: 'tomorrow',
    titleKey: 'statusTomorrow',
    descKey: 'responseTomorrowDesc',
    icon: 'clock',
  },
];

export function ConfirmationPage() {
  const { t, route, navigate, requests, qrPharmacy, locale, updateRequestStatus, showToast } =
    useApp();
  const request = requests.find((item) => item.id === route.requestId);
  const isNew = Boolean(route.fromSubmit);

  if (!request) {
    return (
      <div className="page form-page">
        <Header variant="form" title={t('confirmationTitleExisting')} onBack={() => navigate({ screen: 'requests' })} />
        <main className="page-content form-content">
          <div className="card empty-state">
            <Icon name="info" size={26} />
            <p>{t('requestNotFound')}</p>
            <button type="button" className="btn btn-primary" onClick={() => navigate({ screen: 'requests' })}>
              {t('viewRequests')}
            </button>
          </div>
        </main>
      </div>
    );
  }

  const pharmacy = findPharmacy(request.pharmacyId) ?? qrPharmacy;
  const sample = findSampleImage(request.sampleImage);
  const isExisting = !isNew;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(request.id);
    } catch {
      // Clipboard may be blocked in preview iframes; the number stays visible on screen.
    }
    showToast(t('copied'));
  };

  const handleResponse = (status: DemoStatus) => {
    updateRequestStatus(request.id, status);
    showToast(t('responseUpdated'));
  };

  return (
    <div className="page form-page confirmation-page">
      <Header
        variant="form"
        title={isNew ? t('confirmationTitleNew') : t('confirmationTitleExisting')}
        onBack={() => navigate({ screen: isNew ? 'home' : 'requests' })}
      />

      <main className="page-content form-content">
        <div className="confirmation-stack">
          {isNew && (
            <div className="confirm-hero">
              <span className="confirm-check" aria-hidden="true">
                <Icon name="check" size={30} />
              </span>
              <span className="confirm-demo-chip">{t('demoShort')}</span>
              <h1>{t('confirmationTitleNew')}</h1>
              <p>{t('confirmationSubtitleNew')}</p>
            </div>
          )}

          <div className="card number-card">
            <span className="info-label">{t('numberLabel')}</span>
            <div className="number-row">
              <strong className="request-number">{request.id}</strong>
              <button type="button" className="btn btn-secondary btn-small" onClick={handleCopy}>
                <Icon name="copy" size={15} />
                {t('copy')}
              </button>
            </div>
          </div>

          <div className="card review-card">
            <div className="review-pharmacy">
              <Icon name="qr" size={16} />
              <span>{pharmacy.name}</span>
              <span className="review-demo">{t('demoShort')}</span>
            </div>

            <dl className="summary-list">
              <div className="summary-row">
                <dt>{t('requestLabel')}</dt>
                <dd>{request.kind === 'medicine' ? t('typeMedicine') : t('typePrescription')}</dd>
              </div>
              <div className="summary-row">
                <dt>{t('pharmacyLabel')}</dt>
                <dd>{pharmacy.name}</dd>
              </div>
              <div className="summary-row">
                <dt>{t('requestedOn')}</dt>
                <dd>{formatDate(request.createdAt, locale)}</dd>
              </div>
              <div className="summary-row">
                <dt>{t('statusLabel')}</dt>
                <dd>
                  <StatusPill status={request.status} />
                </dd>
              </div>
              {request.kind === 'medicine' && (
                <>
                  <div className="summary-row">
                    <dt>{t('medicineSummary')}</dt>
                    <dd>{request.medicineName}</dd>
                  </div>
                  <div className="summary-row">
                    <dt>{t('quantitySummary')}</dt>
                    <dd>{request.quantity}</dd>
                  </div>
                </>
              )}
              {request.kind === 'prescription' && sample && (
                <div className="summary-row summary-row-image">
                  <dt>{t('summaryImage')}</dt>
                  <dd>
                    <img className="summary-thumb" src={asset(sample.src)} alt={t(sample.labelKey)} />
                    <span>{t(sample.labelKey)}</span>
                  </dd>
                </div>
              )}
              {request.kind === 'prescription' && request.sampleImage === 'local-demo' && (
                <div className="summary-row">
                  <dt>{t('summaryImage')}</dt>
                  <dd>{t('summaryLocalImage')}</dd>
                </div>
              )}
              {request.note && (
                <div className="summary-row">
                  <dt>{t('noteSummary')}</dt>
                  <dd>{request.note}</dd>
                </div>
              )}
            </dl>
          </div>

          <section className="responses-card" aria-labelledby="demo-responses-title">
            <div className="section-heading">
              <h2 id="demo-responses-title">{t('responsesTitle')}</h2>
              <p>{t('responsesSubtitle')}</p>
            </div>

            <div className="current-response-row">
              <span className="info-label">{t('currentResponse')}</span>
              <StatusPill status={request.status} />
            </div>

            <div className="response-options">
              {responseOptions.map((option) => {
                const selected = request.status === option.status;
                return (
                  <button
                    key={option.status}
                    type="button"
                    className={`response-option response-${option.status}${selected ? ' is-selected' : ''}`}
                    aria-pressed={selected}
                    onClick={() => handleResponse(option.status)}
                  >
                    <span className="response-icon">
                      <Icon name={option.icon} size={18} />
                    </span>
                    <span className="response-text">
                      <strong>{t(option.titleKey)}</strong>
                      <small>{t(option.descKey)}</small>
                    </span>
                    {selected && <Icon name="check" size={18} />}
                  </button>
                );
              })}
            </div>
            <p className="micro-note">
              <Icon name="info" size={15} />
              {t('sampleResponseNote')}
            </p>
          </section>

          <div className="confirmation-actions">
            <button
              type="button"
              className="btn btn-primary btn-large"
              onClick={() => navigate({ screen: 'home' })}
            >
              <Icon name="home" size={18} />
              {t('backHome')}
            </button>
            {!isExisting && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate({ screen: 'requests' })}
              >
                <Icon name="requests" size={17} />
                {t('viewRequests')}
              </button>
            )}
            {isExisting && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate({ screen: 'requests' })}
              >
                <Icon name="requests" size={17} />
                {t('viewRequests')}
              </button>
            )}
          </div>

          <p className="page-footnote">{t('fictionalData')}</p>
        </div>
      </main>
    </div>
  );
}
