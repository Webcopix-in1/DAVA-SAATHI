import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { Icon } from '../components/Icon';
import { OpenPill } from '../components/Pills';
import { asset } from '../utils';
import { getNearbyPharmacies } from '../data/pharmacies';
import {
  formatDuration,
  formatHoursRange,
  formatTime,
  getOpenStatus,
} from '../data/hours';

export function NearbyShopsPage() {
  const { t, qrPharmacy } = useApp();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const shops = getNearbyPharmacies(qrPharmacy.id);

  return (
    <div className="page with-nav">
      <Header variant="main" />

      <main className="page-content">
        <div className="page-heading">
          <span className="eyebrow">
            <Icon name="nearby" size={15} />
            {t('demoShort')}
          </span>
          <h1>{t('nearbyTitle')}</h1>
          <p>{t('nearbySubtitle')}</p>
        </div>

        <div className="info-banner compact">
          <Icon name="info" size={17} />
          <p>{t('nearbyDemoNote')}</p>
        </div>

        <div className="notice-card">
          <span className="notice-icon">
            <Icon name="qr" size={18} />
          </span>
          <div>
            <strong>{qrPharmacy.name}</strong>
            <p>{t('neverReplaces')}</p>
          </div>
        </div>

        <div className="shop-list">
          {shops.map((shop) => {
            const status = getOpenStatus(shop);
            const hoursRange = formatHoursRange(shop, t('open24Hours'));
            const statusDetail = status.hasValidHours
              ? status.is24Hours
                ? ''
                : status.isOpen && status.closingInMinutes !== null
                ? t('closesIn', { time: formatDuration(status.closingInMinutes, t) })
                : status.opensAtMinutes !== null
                  ? t('opensAt', { time: formatTime(status.opensAtMinutes) })
                  : ''
              : '';
            const expanded = expandedId === shop.id;
            const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${shop.name}, ${shop.address}`,
            )}`;
            const callUrl = `tel:${shop.phone.replace(/\s+/g, '')}`;

            return (
              <article key={shop.id} className="card shop-card">
                <div className="shop-photo-wrap">
                  <img
                    className="shop-photo"
                    src={asset(shop.image)}
                    alt={shop.name}
                    loading="lazy"
                  />
                  <span className="photo-demo-chip">{t('demoShopCard')}</span>
                  <span className="distance-chip">
                    {t('demoDistance')}: {t('away', { distance: shop.distanceKm.toFixed(1) })}
                  </span>
                </div>

                <div className="shop-body">
                  <div className="shop-title-row">
                    <h2>{shop.name}</h2>
                    <OpenPill isOpen={status.isOpen} hasValidHours={status.hasValidHours} />
                  </div>
                  <p className="shop-address">
                    <Icon name="nearby" size={16} />
                    {shop.address}
                  </p>
                  <div className="shop-hours-row">
                    <Icon name="clock" size={16} />
                    <span>
                      {status.hasValidHours ? hoursRange : t('hoursNotProvided')}
                      {statusDetail ? ` · ${statusDetail}` : ''}
                    </span>
                  </div>

                  <div className="quick-actions">
                    <a className="quick-action" href={mapUrl} target="_blank" rel="noreferrer">
                      <Icon name="map" size={17} />
                      {t('map')}
                    </a>
                    <a className="quick-action" href={callUrl}>
                      <Icon name="phone" size={17} />
                      {t('call')}
                    </a>
                    <button
                      type="button"
                      className="quick-action"
                      aria-expanded={expanded}
                      onClick={() => setExpandedId(expanded ? null : shop.id)}
                    >
                      <Icon name="info" size={17} />
                      {expanded ? t('hideDetails') : t('details')}
                    </button>
                  </div>

                  {expanded && (
                    <div className="shop-details">
                      {shop.owner ? (
                        <div className="shop-detail-row">
                          {shop.owner.photo ? (
                            <img
                              className="owner-photo small"
                              src={asset(shop.owner.photo)}
                              alt={shop.owner.name}
                            />
                          ) : (
                            <span className="owner-initial small" aria-hidden="true">
                              {shop.owner.name.trim().charAt(0).toUpperCase()}
                            </span>
                          )}
                          <div>
                            <span className="info-label">{t('ownerLabel')}</span>
                            <span className="info-value">{shop.owner.name}</span>
                          </div>
                        </div>
                      ) : null}
                      <p className="micro-note">
                        <Icon name="info" size={15} />
                        {t('demoDistance')} · {t('noLiveLocation')} {t('demoStatusNote')}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <p className="page-footnote">{t('noLiveLocation')}</p>
      </main>
    </div>
  );
}
