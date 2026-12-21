import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { Icon } from '../components/Icon';
import { DemoBadge, ProgressPill } from '../components/Pills';
import { DemoQr } from '../components/DemoQr';
import { billLineTotal, billTotal, formatBillAmount } from '../data/order';
import { findPharmacy } from '../data/pharmacies';
import { quantityUnitLabel } from '../data/medicines';
import { formatDate } from '../data/hours';

export function PaymentPage() {
  const {
    t,
    route,
    navigate,
    requests,
    qrPharmacy,
    locale,
    markPaid,
    playSuccess,
  } = useApp();
  const [justPaid, setJustPaid] = useState(false);

  const request = requests.find((item) => item.id === route.requestId);
  const backToRequest = () => {
    if (request) {
      navigate({ screen: 'confirmation', requestId: request.id, fromSubmit: false });
    } else {
      navigate({ screen: 'requests' });
    }
  };

  if (!request) {
    return (
      <div className="page form-page">
        <Header variant="form" title={t('paymentTitle')} onBack={() => navigate({ screen: 'requests' })} />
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

  if (!justPaid && request.paymentDone) {
    return (
      <div className="page form-page">
        <Header variant="form" title={t('paymentTitle')} onBack={backToRequest} />
        <main className="page-content form-content">
          <div className="card empty-state">
            <span className="empty-icon">
              <Icon name="check" size={26} />
            </span>
            <h2>{t('paymentAlreadyDone')}</h2>
            <button type="button" className="btn btn-primary" onClick={backToRequest}>
              <Icon name="receipt" size={17} />
              {t('backToRequest')}
            </button>
          </div>
        </main>
      </div>
    );
  }

  if (!justPaid && request.response !== 'available') {
    return (
      <div className="page form-page">
        <Header variant="form" title={t('paymentTitle')} onBack={backToRequest} />
        <main className="page-content form-content">
          <div className="card empty-state">
            <span className="empty-icon">
              <Icon name="lock" size={26} />
            </span>
            <h2>{t('paymentTitle')}</h2>
            <p>{t('paymentUnavailable')}</p>
            <button type="button" className="btn btn-primary" onClick={backToRequest}>
              <Icon name="arrowLeft" size={17} />
              {t('backToRequest')}
            </button>
          </div>
        </main>
      </div>
    );
  }

  if (justPaid) {
    return (
      <div className="page form-page">
        <Header variant="form" title={t('paymentTitle')} onBack={backToRequest} />
        <main className="page-content form-content">
          <div className="confirmation-stack payment-success">
            <div className="confirm-hero">
              <span className="confirm-check pop" aria-hidden="true">
                <Icon name="check" size={30} />
              </span>
              <span className="confirm-demo-chip">{t('demoShort')}</span>
              <h1>{t('demoPaySuccessTitle')}</h1>
              <p>{t('demoPaySuccessBody')}</p>
            </div>

            <section className="card stage-card preparing-card" aria-labelledby="payment-preparing-title">
              <span className="stage-icon preparing-icon" aria-hidden="true">
                <Icon name="clock" size={24} />
              </span>
              <div>
                <h2 id="payment-preparing-title">{t('preparingTitle')}</h2>
                <p>{t('preparingNow')}</p>
                <div className="stage-status">
                  <ProgressPill request={request} />
                </div>
              </div>
            </section>

            <div className="paid-banner" role="status">
              <span className="paid-check" aria-hidden="true">
                <Icon name="check" size={16} />
              </span>
              <span>{t('paymentDoneNote')}</span>
            </div>

            <div className="confirmation-actions">
              <button
                type="button"
                className="btn btn-primary btn-large"
                onClick={backToRequest}
              >
                <Icon name="receipt" size={18} />
                {t('backToRequest')}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate({ screen: 'home' })}
              >
                <Icon name="home" size={17} />
                {t('backHome')}
              </button>
            </div>

            <p className="page-footnote">{t('fictionalData')}</p>
          </div>
        </main>
      </div>
    );
  }

  const pharmacy = findPharmacy(request.pharmacyId) ?? qrPharmacy;
  const total = billTotal(request.items);

  const handlePay = () => {
    markPaid(request.id);
    playSuccess();
    setJustPaid(true);
  };

  return (
    <div className="page form-page">
      <Header variant="form" title={t('paymentTitle')} onBack={backToRequest} />

      <main className="page-content form-content">
        <div className="confirmation-stack">
          <div className="payment-banner" role="note">
            <span className="payment-banner-icon" aria-hidden="true">
              <Icon name="shield" size={20} />
            </span>
            <div>
              <strong>{t('demoPaymentBanner')}</strong>
              <p>{t('demoPaymentBody')}</p>
            </div>
          </div>

          <section className="card bill-card" aria-labelledby="payment-bill-title">
            <div className="bill-head">
              <div>
                <h2 id="payment-bill-title">{t('confirmedItemsTitle')}</h2>
                <p>{t('confirmedItemsSub')}</p>
              </div>
              <DemoBadge label={t('demoShort')} />
            </div>

            <div className="review-pharmacy">
              <Icon name="qr" size={16} />
              <span>{pharmacy.name}</span>
              <span className="review-demo">{t('demoShort')}</span>
            </div>

            <dl className="summary-list">
              <div className="summary-row">
                <dt>{t('numberLabel')}</dt>
                <dd>{request.id}</dd>
              </div>
              <div className="summary-row">
                <dt>{t('requestedOn')}</dt>
                <dd>{formatDate(request.createdAt, locale)}</dd>
              </div>
            </dl>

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
                          {formatBillAmount(item.demoPrice)} / {t(item.unitKey)}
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
          </section>

          <section className="card payment-card" aria-labelledby="payment-amount-title">
            <div className="payment-amount">
              <span className="info-label" id="payment-amount-title">
                {t('paymentAmountLabel')}
              </span>
              <strong>{formatBillAmount(total)}</strong>
              <DemoBadge label={t('demoShort')} />
            </div>

            <div className="demo-qr-box">
              <DemoQr value={request.id} size={172} label={t('demoQrNote')} />
            </div>
            <p className="pickup-qr-note">{t('demoQrNote')}</p>

            <button
              type="button"
              className="btn btn-primary btn-large pay-button"
              onClick={handlePay}
            >
              <Icon name="lock" size={18} />
              {t('demoPayComplete')}
            </button>
            <p className="micro-note centered">
              <Icon name="info" size={15} />
              {t('demoPaymentBanner')}
            </p>
          </section>

          <p className="page-footnote">{t('fictionalData')}</p>
        </div>
      </main>
    </div>
  );
}
