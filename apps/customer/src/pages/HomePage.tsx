import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { DemoBadge, OpenPill } from '../components/Pills';
import { Stars } from '../components/StarRating';
import { Icon } from '../components/Icon';
import { Modal } from '../components/Modal';
import { asset } from '../utils';
import { getNearbyPharmacies } from '../data/pharmacies';
import { averageRating } from '../data/reviews';
import {
  formatDate,
  formatDuration,
  formatHoursRange,
  formatTime,
  getOpenStatus,
} from '../data/hours';

export function HomePage() {
  const { t, navigate, qrPharmacy, reviews, locale } = useApp();
  const [ownerOpen, setOwnerOpen] = useState(false);
  const status = getOpenStatus(qrPharmacy);
  const nearby = getNearbyPharmacies(qrPharmacy.id);
  const nearbyOpen = nearby.filter((pharmacy) => {
    const shopStatus = getOpenStatus(pharmacy);
    return shopStatus.hasValidHours && shopStatus.isOpen;
  });
  const owner = qrPharmacy.owner;
  const ownerInitial = owner?.name.trim().charAt(0).toUpperCase();
  const hoursRange = formatHoursRange(qrPharmacy, t('open24Hours'));
  const rating = averageRating(reviews);
  const latestReviews = reviews.slice(0, 2);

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
              width={800}
              height={534}
              loading="eager"
              decoding="async"
            />
            <div className="hero-photo-shade" aria-hidden="true" />
            <div className="float-meds" aria-hidden="true">
              <span className="float-med float-med-a">
                <Icon name="pill" size={18} />
              </span>
              <span className="float-med float-med-c">
                <Icon name="sparkle" size={14} />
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
                  <Icon name="scanDoc" size={22} />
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

              {owner && (
                <button
                  type="button"
                  className="info-row owner-row"
                  aria-label={t('ownerProfileButton')}
                  onClick={() => setOwnerOpen(true)}
                >
                  {owner.photo ? (
                    <img
                      className="owner-photo"
                      src={asset(owner.photo)}
                      alt=""
                      width={800}
                      height={1200}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <span className="owner-initial" aria-hidden="true">
                      {ownerInitial}
                    </span>
                  )}
                  <span className="info-text">
                    <span className="info-label">{t('ownerLabel')}</span>
                    <span className="info-value">{owner.name}</span>
                    <span className="owner-hint">
                      <Icon name="user" size={13} />
                      {t('ownerProfileHint')}
                    </span>
                  </span>
                  <span className="owner-chevron" aria-hidden="true">
                    <Icon name="chevronRight" size={18} />
                  </span>
                </button>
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

        <section className="card home-reviews-card" aria-labelledby="home-reviews-title">
          <div className="reviews-card-head">
            <div>
              <h2 id="home-reviews-title">{t('reviewsHomeTitle')}</h2>
              <p>{t('reviewsHomeSub')}</p>
            </div>
            <DemoBadge label={t('reviewDemoBadge')} />
          </div>

          <div className="reviews-summary">
            <strong className="reviews-score">{rating.toFixed(1)}</strong>
            <div className="reviews-summary-text">
              <Stars value={rating} size={16} />
              <span>{t('reviewsCount', { count: reviews.length })}</span>
            </div>
          </div>

          {latestReviews.length > 0 ? (
            <ul className="home-review-list">
              {latestReviews.map((review) => (
                <li key={review.id} className="home-review-item">
                  <div className="home-review-top">
                    <strong>{review.author}</strong>
                    <Stars value={review.rating} size={13} />
                  </div>
                  {review.text && <p>{review.text}</p>}
                  <span className="review-meta">
                    {formatDate(review.date, locale)} · {t('reviewDemoBadge')}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty-inline">{t('reviewsEmpty')}</p>
          )}

          <button
            type="button"
            className="btn btn-secondary btn-small view-all-btn"
            onClick={() => navigate({ screen: 'reviews' })}
          >
            {t('reviewsSeeAll')}
            <Icon name="chevronRight" size={17} />
          </button>
        </section>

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
                        width={800}
                        height={533}
                        loading="lazy"
                        decoding="async"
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

      <Modal
        open={ownerOpen && Boolean(owner)}
        onClose={() => setOwnerOpen(false)}
        title={t('ownerProfileTitle')}
        closeLabel={t('close')}
      >
        {owner && (
          <div className="owner-profile">
            <div className="owner-profile-photo-wrap">
              {owner.photo ? (
                <img
                  className="owner-profile-photo"
                  src={asset(owner.photo)}
                  alt={t('ownerProfilePhotoAlt')}
                  width={800}
                  height={1200}
                  decoding="async"
                />
              ) : (
                <span className="owner-profile-initial" aria-hidden="true">
                  {ownerInitial}
                </span>
              )}
              <span className="owner-profile-demo">
                <Icon name="shield" size={13} />
                {t('demoShort')}
              </span>
            </div>
            <div className="owner-profile-body">
              <div className="owner-profile-name-row">
                <h3>{owner.name}</h3>
                <DemoBadge />
              </div>
              <span className="info-label">{t('ownerRoleLabel')}</span>
              <span className="owner-role">{t(owner.roleKey)}</span>
              <p className="micro-note">
                <Icon name="shield" size={15} />
                {t('ownerPublicNote')}
              </p>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setOwnerOpen(false)}
            >
              {t('close')}
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
