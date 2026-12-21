import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { Icon, type IconName } from '../components/Icon';
import { DemoBadge, ProgressPill } from '../components/Pills';
import { PickupTracker } from '../components/PickupTracker';
import { DemoQr } from '../components/DemoQr';
import { StarInput, Stars } from '../components/StarRating';
import { asset } from '../utils';
import { findPharmacy } from '../data/pharmacies';
import { findSampleImage } from '../data/samples';
import { formatDate } from '../data/hours';
import { quantityUnitLabel } from '../data/medicines';
import { billLineTotal, billTotal, formatBillAmount } from '../data/order';
import type { ShopResponse } from '../types';

const responseOptions: {
  response: ShopResponse;
  titleKey: 'statusAvailable' | 'statusUnavailable' | 'statusTomorrow';
  descKey: 'responseAvailableDesc' | 'responseUnavailableDesc' | 'responseTomorrowDesc';
  icon: IconName;
}[] = [
  {
    response: 'available',
    titleKey: 'statusAvailable',
    descKey: 'responseAvailableDesc',
    icon: 'check',
  },
  {
    response: 'unavailable',
    titleKey: 'statusUnavailable',
    descKey: 'responseUnavailableDesc',
    icon: 'close',
  },
  {
    response: 'tomorrow',
    titleKey: 'statusTomorrow',
    descKey: 'responseTomorrowDesc',
    icon: 'clock',
  },
];

export function ConfirmationPage() {
  const {
    t,
    route,
    navigate,
    requests,
    reviews,
    qrPharmacy,
    locale,
    updateRequestResponse,
    markReady,
    markCollected,
    addReview,
    deleteRequest,
    removePrescriptionPreview,
    playSuccess,
    showToast,
  } = useApp();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [reviewError, setReviewError] = useState('');

  const request = requests.find((item) => item.id === route.requestId);
  const isNew = Boolean(route.fromSubmit);

  if (!request) {
    return (
      <div className="page form-page">
        <Header
          variant="form"
          title={t('confirmationTitleExisting')}
          onBack={() => navigate({ screen: 'requests' })}
        />
        <main className="page-content form-content">
          <div className="card empty-state">
            <Icon name="info" size={26} />
            <p>{t('requestNotFound')}</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate({ screen: 'requests' })}
            >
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
  const responseLocked = Boolean(request.paymentDone);
  const showBill = request.response === 'available';
  const total = billTotal(request.items);
  const myReview = request.reviewId
    ? reviews.find((review) => review.id === request.reviewId)
    : undefined;
  const canReview = request.stage === 'collected';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(request.id);
    } catch {
      // Clipboard may be blocked in preview iframes; the number stays visible on screen.
    }
    showToast(t('copied'));
  };

  const handleResponse = (response: ShopResponse) => {
    if (responseLocked) return;
    updateRequestResponse(request.id, response);
    showToast(t('responseUpdated'));
  };

  const handleDeleteRequest = () => {
    deleteRequest(request.id);
    navigate({ screen: 'requests' });
  };

  const handleSubmitReview = () => {
    if (rating < 1) {
      setReviewError(t('reviewChooseStarsError'));
      return;
    }
    setReviewError('');
    addReview({ requestId: request.id, rating, text: comment });
    setComment('');
    setRating(0);
    showToast(t('reviewThanks'));
  };

  const trackerNote = (() => {
    if (request.stage === 'collected') return t('collectedBody');
    if (request.stage === 'ready') return '';
    if (request.stage === 'preparing' && request.paymentDone) return '';
    if (request.response === 'pending') return t('pendingBody');
    if (request.response === 'unavailable') return t('stoppedUnavailableBody');
    if (request.response === 'tomorrow') return t('stoppedTomorrowBody');
    if (!request.paymentDone) return t('statusAvailableNext');
    return '';
  })();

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
              <span className="confirm-check pop" aria-hidden="true">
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
                <dt>{t('requestedOn')}</dt>
                <dd>{formatDate(request.createdAt, locale)}</dd>
              </div>
              <div className="summary-row">
                <dt>{t('statusLabel')}</dt>
                <dd>
                  <ProgressPill request={request} />
                </dd>
              </div>
              {request.kind === 'prescription' && sample && (
                <div className="summary-row summary-row-image">
                  <dt>{t('summaryImage')}</dt>
                  <dd>
                    <img
                      className="summary-thumb"
                      src={asset(sample.src)}
                      alt={t(sample.labelKey)}
                      width={800}
                      height={528}
                      loading="lazy"
                      decoding="async"
                    />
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
              {request.kind === 'prescription' && !request.sampleImage && (
                <div className="summary-row">
                  <dt>{t('summaryImage')}</dt>
                  <dd>{t('previewRemoved')}</dd>
                </div>
              )}
              {request.note && (
                <div className="summary-row">
                  <dt>{t('noteSummary')}</dt>
                  <dd>{request.note}</dd>
                </div>
              )}
            </dl>

            {request.items.length > 0 && (
              <>
                <h2 className="review-section-title">{t('requestItemsTitle')}</h2>
                <ul className="summary-items">
                  {request.items.map((item) => (
                    <li key={item.id} className="summary-item">
                      <div className="summary-item-info">
                        <strong>{item.name}</strong>
                        {item.strength && <small>{item.strength}</small>}
                      </div>
                      <span className="summary-item-qty">
                        {item.quantity} {quantityUnitLabel(item.quantity, item.unitKey, t)}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {request.sampleImage && (
              <div className="request-danger-actions">
                <button
                  type="button"
                  className="btn btn-ghost-danger btn-small"
                  onClick={() => removePrescriptionPreview(request.id)}
                >
                  <Icon name="trash" size={16} />
                  {t('deletePrescriptionPreview')}
                </button>
              </div>
            )}
          </div>

          <section className="card tracker-card" aria-labelledby="tracker-title">
            <div className="tracker-head">
              <div>
                <h2 id="tracker-title">{t('trackerTitle')}</h2>
                <p className="micro-note">{t('sampleResponseNote')}</p>
              </div>
              <DemoBadge label={t('demoShort')} />
            </div>
            <PickupTracker request={request} />
            {trackerNote && (
              <p className="micro-note tracker-note">
                <Icon name="info" size={15} />
                {trackerNote}
              </p>
            )}
          </section>

          <section className="responses-card" aria-labelledby="demo-responses-title">
            <div className="section-heading">
              <h2 id="demo-responses-title">{t('responsesTitle')}</h2>
              <p>{t('responsesSubtitle')}</p>
            </div>

            <div className="current-response-row">
              <span className="info-label">{t('currentResponse')}</span>
              <ProgressPill request={request} />
            </div>

            {!responseLocked ? (
              <>
                <div className="response-options">
                  {responseOptions.map((option) => {
                    const selected = request.response === option.response;
                    return (
                      <button
                        key={option.response}
                        type="button"
                        className={`response-option response-${option.response}${selected ? ' is-selected' : ''}`}
                        aria-pressed={selected}
                        onClick={() => handleResponse(option.response)}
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
                  {t('responseChooseHint')}
                </p>
              </>
            ) : (
              <p className="micro-note">
                <Icon name="info" size={15} />
                {t('responseLockedNote')}
              </p>
            )}
          </section>

          {showBill && (
            <section className="card bill-card" aria-labelledby="bill-title">
              <div className="bill-head">
                <div>
                  <h2 id="bill-title">{t('confirmedItemsTitle')}</h2>
                  <p>{t('confirmedItemsSub')}</p>
                </div>
                <DemoBadge label={t('demoShort')} />
              </div>

              {request.kind === 'prescription' && (
                <p className="micro-note bill-rx-note">
                  <Icon name="info" size={15} />
                  {t('prescriptionDemoItemsNote')}
                </p>
              )}

              <ul className="bill-items">
                {request.items.map((item) => (
                  <li key={item.id} className="bill-item">
                    <div className="bill-item-main">
                      <strong>{item.name}</strong>
                      {item.strength && <small>{item.strength}</small>}
                      <span className="bill-item-meta">
                        {item.quantity} {quantityUnitLabel(item.quantity, item.unitKey, t)}
                        {item.demoPrice !== undefined && (
                          <>
                            {' · '}
                            {formatBillAmount(item.demoPrice)} /{' '}
                            {t(item.unitKey)}
                          </>
                        )}
                      </span>
                    </div>
                    <span className="bill-item-total">
                      {item.demoPrice !== undefined ? formatBillAmount(billLineTotal(item)) : '—'}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="bill-total-row">
                <span>{t('demoTotal')}</span>
                <strong>{formatBillAmount(total)}</strong>
              </div>
              <p className="bill-disclaimer">
                <Icon name="info" size={15} />
                {t('billPreviewNote')}
              </p>

              {request.paymentDone ? (
                <div className="paid-banner" role="status">
                  <span className="paid-check" aria-hidden="true">
                    <Icon name="check" size={16} />
                  </span>
                  <span>{t('paymentDoneNote')}</span>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    className="btn btn-primary btn-large pay-button"
                    onClick={() =>
                      navigate({ screen: 'payment', requestId: request.id })
                    }
                  >
                    <Icon name="lock" size={18} />
                    {t('payToReserve')}
                  </button>
                  <p className="micro-note centered">
                    <Icon name="info" size={15} />
                    {t('paymentDemoLink')} {t('onlineOnlyNote')}
                  </p>
                </>
              )}
            </section>
          )}

          {request.paymentDone && request.stage === 'preparing' && (
            <section className="card stage-card preparing-card" aria-labelledby="preparing-title">
              <span className="stage-icon preparing-icon" aria-hidden="true">
                <Icon name="clock" size={24} />
              </span>
              <div>
                <h2 id="preparing-title">{t('preparingTitle')}</h2>
                <p>{t('preparingBody')}</p>
              </div>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => markReady(request.id)}
              >
                <Icon name="check" size={17} />
                {t('markReadyDemo')}
              </button>
            </section>
          )}

          {request.paymentDone && request.stage === 'ready' && (
            <section className="card pickup-card" aria-labelledby="pickup-title">
              <div className="bill-head">
                <div>
                  <h2 id="pickup-title">{t('readyTitle')}</h2>
                  <p>{t('readyBody')}</p>
                </div>
                <DemoBadge label={t('demoShort')} />
              </div>

              <div className="pickup-rule">
                <Icon name="nearby" size={18} />
                <strong>{t('pickupAtShop')}</strong>
              </div>

              <div className="pickup-code-box">
                <span className="info-label">{t('pickupCodeLabel')}</span>
                <strong className="pickup-code">{request.pickupCode}</strong>
                <DemoQr value={request.pickupCode ?? request.id} label={t('demoQrNote')} size={164} />
                <span className="pickup-qr-note">{t('demoQrNote')}</span>
                <p className="micro-note centered">{t('pickupCodeHint')}</p>
              </div>

              <button
                type="button"
                className="btn btn-primary btn-large"
                onClick={() => {
                  markCollected(request.id);
                  playSuccess();
                }}
              >
                <Icon name="check" size={18} />
                {t('markCollectedDemo')}
              </button>
            </section>
          )}

          {request.paymentDone && request.stage === 'collected' && (
            <section className="card stage-card collected-card" aria-labelledby="collected-title">
              <span className="stage-icon collected-icon pop" aria-hidden="true">
                <Icon name="check" size={26} />
              </span>
              <div>
                <h2 id="collected-title">{t('collectedTitle')}</h2>
                <p>{t('collectedBody')}</p>
              </div>
            </section>
          )}

          {canReview ? (
            <section className="card review-write-card" aria-labelledby="review-write-title">
              {request.reviewed && myReview ? (
                <>
                  <div className="bill-head">
                    <div>
                      <h2 id="review-write-title">{t('reviewAlready')}</h2>
                      <p>{t('reviewThanks')}</p>
                    </div>
                    <DemoBadge label={t('reviewDemoBadge')} />
                  </div>
                  <div className="review-saved">
                    <Stars value={myReview.rating} size={18} />
                    {myReview.text && <p>{myReview.text}</p>}
                    <span className="review-meta">{formatDate(myReview.date, locale)}</span>
                  </div>
                  <p className="micro-note">
                    <Icon name="info" size={15} />
                    {t('reviewNotPosted')}
                  </p>
                </>
              ) : (
                <>
                  <div className="bill-head">
                    <div>
                      <h2 id="review-write-title">{t('reviewWriteTitle')}</h2>
                      <p>{t('reviewWriteSub')}</p>
                    </div>
                    <DemoBadge label={t('reviewDemoBadge')} />
                  </div>
                  <div className="star-input-row">
                    <StarInput value={rating} onChange={(value) => {
                      setRating(value);
                      if (reviewError) setReviewError('');
                    }} />
                    <span className="star-input-value">
                      {rating > 0 ? t('reviewStarsValue', { rating }) : ''}
                    </span>
                  </div>
                  {reviewError && (
                    <p className="field-error" role="alert">
                      {reviewError}
                    </p>
                  )}
                  <label className="field" htmlFor="review-comment">
                    <span className="field-label">{t('reviewCommentLabel')}</span>
                    <textarea
                      id="review-comment"
                      rows={3}
                      maxLength={160}
                      value={comment}
                      onChange={(event) => setComment(event.target.value)}
                      placeholder={t('reviewCommentPlaceholder')}
                      autoComplete="off"
                      enterKeyHint="done"
                    />
                    <span className="char-counter">{t('noteCounter', { count: comment.length })}</span>
                  </label>
                  <button
                    type="button"
                    className="btn btn-primary btn-large"
                    onClick={handleSubmitReview}
                  >
                    <Icon name="star" size={18} />
                    {t('reviewSubmit')}
                  </button>
                  <p className="micro-note">
                    <Icon name="info" size={15} />
                    {t('reviewNotPosted')}
                  </p>
                </>
              )}
            </section>
          ) : (
            request.paymentDone && (
              <p className="review-locked micro-note">
                <Icon name="lock" size={15} />
                {t('reviewLockedHint')}
              </p>
            )
          )}

          <div className="confirmation-actions">
            <button
              type="button"
              className="btn btn-primary btn-large"
              onClick={() => navigate({ screen: 'home' })}
            >
              <Icon name="home" size={18} />
              {t('backHome')}
            </button>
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
            <button
              type="button"
              className="btn btn-ghost-danger"
              onClick={handleDeleteRequest}
            >
              <Icon name="trash" size={17} />
              {t('deleteRequest')}
            </button>
          </div>

          <p className="page-footnote">{t('fictionalData')}</p>
        </div>
      </main>
    </div>
  );
}
