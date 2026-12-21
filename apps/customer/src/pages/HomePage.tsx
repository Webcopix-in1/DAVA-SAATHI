import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { DemoBadge, OpenPill } from '../components/Pills';
import { Icon } from '../components/Icon';
import { asset } from '../utils';
import { getNearbyPharmacies } from '../data/pharmacies';
import {
  formatDuration,
  formatHoursRange,
  formatTime,
  getOpenStatus,
} from '../data/hours';

export function HomePage() {
  const { t, navigate, qrPharmacy } = useApp();
  const status = getOpenStatus(qrPharmacy);
  const nearby = getNearbyPharmacies(qrPharmacy.id);
  const nearbyOpen = nearby.filter((pharmacy) => {
    const shopStatus = getOpenStatus(pharmacy);
    return shopStatus.hasValidHours && shopStatus.isOpen;
  });
  const ownerInitial = qrPharmacy.owner?.name.trim().charAt(0).toUpperCase();
  const hoursRange = formatHoursRange(qrPharmacy, t('open24Hours'));

  const statusDetail = status.hasValidHours
    ? status.is24Hours
      ? ''
      : status.isOpen && status.closingInMinutes !== null
      ? t('closesIn', { time: formatDuration(status.closingInMinutes, t) })
      : status.opensAtMinutes !== null
        ? t('opensAt', { time: formatTime(status.opensAtMinutes) })
        : ''
    : '';

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${qrPharmacy.name}, ${qrPharmacy.address}`,
  )}`;
  const callUrl = `tel:${qrPharmacy.phone.replace(/\s+/g, '')}`;

  return (
    <div className="page with-nav">
      <Header variant="main" />

      <main className="page-content home-content">
        <div className="qr-context-row">
          <span className="qr-chip">
            <Icon name="qr" size={15} />
            {t('openedFromQr')}
          </span>
          <DemoBadge />
        </div>

        <article className="hero-card">
          <div className="hero-photo-wrap">
            <img
              className="hero-photo"
              src={asset(qrPharmacy.image)}
              alt={qrPharmacy.name}
              loading="eager"
            />
            <div className="hero-photo-shade" aria-hidden="true" />
            <div className="float-meds" aria-hidden="true">
              <span className="float-med float-med-a">
                <Icon name="pill" size={20} />
              </span>
              <span className="float-med float-med-b">
                <Icon name="sparkle" size={16} />
              </span>
              <span className="float-med float-med-c">
                <Icon name="pill" size={14} />
              </span>
            </div>
            <span className="photo-demo-chip">{t('demoShopCard')}</span>
          </div>

          <div className="hero-body">
            <div className="hero-title-row">
              <h1 className="hero-name">{qrPharmacy.name}</h1>
              <OpenPill isOpen={status.isOpen} hasValidHours={status.hasValidHours} />
            </div>

            <p className="qr-note">
              <Icon name="qr" size={15} />
              {t('qrDemoNote')}
            </p>

            <div className="primary-actions">
              <button
                type="button"
                className="action-btn action-btn-primary"
                onClick={() => navigate({ screen: 'medicine' })}
              >
                <span className="action-btn-icon">
                  <Icon name="search" size={22} />
                </span>
                <span className="action-btn-text">
                  <strong>{t('findMedicine')}</strong>
                  <small>{t('findMedicineSub')}</small>
                </span>
                <Icon name="chevronRight" size={20} />
              </button>
              <button
                type="button"
                className="action-btn action-btn-secondary"
                onClick={() => navigate({ screen: 'prescription' })}
              >
                <span className="action-btn-icon">
                  <Icon name="prescription" size={22} />
                </span>
                <span className="action-btn-text">
                  <strong>{t('sendPrescription')}</strong>
                  <small>{t('sendPrescriptionSub')}</small>
                </span>
                <Icon name="chevronRight" size={20} />
              </button>
            </div>

            <div className="info-rows">
              <div className="info-row">
                <span className="info-icon">
                  <Icon name="nearby" size={18} />
                </span>
                <div className="info-text">
                  <span className="info-label">{t('addressLabel')}</span>
                  <span className="info-value">{qrPharmacy.address}</span>
                </div>
              </div>

              <div className="info-row">
                <span className="info-icon">
                  <Icon name="clock" size={18} />
                </span>
                <div className="info-text">
                  <span className="info-label">{t('shopHours')}</span>
                  <span className="info-value">
                    {status.hasValidHours ? hoursRange : t('hoursNotProvided')}
                  </span>
                  {statusDetail && <span className="info-secondary">{statusDetail}</span>}
                </div>
              </div>

              {qrPharmacy.owner && (
                <div className="info-row">
                  {qrPharmacy.owner.photo ? (
                    <img
                      className="owner-photo"
                      src={asset(qrPharmacy.owner.photo)}
                      alt={qrPharmacy.owner.name}
                    />
                  ) : (
                    <span className="owner-initial" aria-hidden="true">
                      {ownerInitial}
                    </span>
                  )}
                  <div className="info-text">
                    <span className="info-label">{t('ownerLabel')}</span>
                    <span className="info-value">{qrPharmacy.owner.name}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="quick-actions">
              <a className="quick-action" href={mapUrl} target="_blank" rel="noreferrer">
                <Icon name="map" size={18} />
                {t('map')}
              </a>
              <a className="quick-action" href={callUrl}>
                <Icon name="phone" size={18} />
                {t('call')}
              </a>
            </div>

            <p className="micro-note">
              <Icon name="info" size={15} />
              {t('demoStatusNote')} {t('sampleStatus')}
            </p>
          </div>
        </article>

        <section className="section nearby-section">
          <div className="section-heading">
            <h2>{t('nearbyOpenTitle')}</h2>
            <p>{t('nearbyOpenSub')}</p>
          </div>

          {nearbyOpen.length > 0 ? (
            <div className="nearby-strip">
              {nearbyOpen.map((pharmacy) => {
                const shopStatus = getOpenStatus(pharmacy);
                return (
                  <button
                    key={pharmacy.id}
                    type="button"
                    className="nearby-mini-card"
                    onClick={() => navigate({ screen: 'nearby' })}
                  >
                    <div className="nearby-mini-photo-wrap">
                      <img
                        className="nearby-mini-photo"
                        src={asset(pharmacy.image)}
                        alt={pharmacy.name}
                        loading="lazy"
                      />
                      <span className="mini-demo-chip">{t('demoShort')}</span>
                    </div>
                    <div className="nearby-mini-body">
                      <strong>{pharmacy.name}</strong>
                      <span className="nearby-mini-area">
                        {pharmacy.area} · {t('away', { distance: pharmacy.distanceKm.toFixed(1) })}
                      </span>
                      <div className="nearby-mini-status">
                        <OpenPill isOpen={shopStatus.isOpen} hasValidHours={shopStatus.hasValidHours} />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="empty-inline">{t('nearbyEmpty')}</p>
          )}

          <button
            type="button"
            className="btn btn-ghost btn-small view-all-btn"
            onClick={() => navigate({ screen: 'nearby' })}
          >
            {t('viewAllNearby')}
            <Icon name="chevronRight" size={17} />
          </button>
          <p className="micro-note centered">{t('sampleStatus')}</p>
        </section>

        <p className="page-footnote">{t('footerNote')}</p>
      </main>
    </div>
  );
}
