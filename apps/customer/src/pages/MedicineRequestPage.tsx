import { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { RequestSteps } from '../components/RequestSteps';
import { Icon } from '../components/Icon';
import { medicineLabel, medicines } from '../data/medicines';
import { generateDemoRequestId } from '../data/requests';
import type { RequestRecord } from '../types';

export function MedicineRequestPage() {
  const { t, navigate, qrPharmacy, addRequest } = useApp();
  const [step, setStep] = useState<'form' | 'review'>('form');
  const [medicineName, setMedicineName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const trimmed = medicineName.trim();
  const matched = useMemo(
    () =>
      medicines.find(
        (medicine) => medicineLabel(medicine).toLowerCase() === trimmed.toLowerCase(),
      ) ?? null,
    [trimmed],
  );

  const suggestions = useMemo(() => {
    if (!trimmed) return medicines.slice(0, 6);
    const term = trimmed.toLowerCase();
    return medicines.filter(
      (medicine) =>
        medicineLabel(medicine).toLowerCase().includes(term) || medicine.id.includes(term.replace(/\s+/g, '-')),
    );
  }, [trimmed]);

  const clampQty = (value: number) => Math.min(20, Math.max(1, Number.isFinite(value) ? Math.round(value) : 1));

  const handleBack = () => {
    if (step === 'review') {
      setStep('form');
    } else {
      navigate({ screen: 'home' });
    }
  };

  const handleReview = () => {
    if (!trimmed) {
      setError(t('errorMedicine'));
      return;
    }
    setError('');
    setStep('review');
    window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 0);
  };

  const handleSubmit = () => {
    if (!trimmed) {
      setStep('form');
      setError(t('errorMedicine'));
      return;
    }
    const record: RequestRecord = {
      id: generateDemoRequestId(),
      kind: 'medicine',
      pharmacyId: qrPharmacy.id,
      createdAt: new Date().toISOString(),
      status: 'pending',
      medicineName: trimmed,
      quantity,
      note: note.trim() ? note.trim() : undefined,
    };
    addRequest(record);
    navigate({ screen: 'confirmation', requestId: record.id, fromSubmit: true });
  };

  return (
    <div className="page form-page">
      <Header
        variant="form"
        title={step === 'form' ? t('medicineTitle') : t('reviewTitle')}
        onBack={handleBack}
      />

      <main className="page-content form-content">
        <RequestSteps firstLabel={t('stepChooseMedicine')} current={step === 'form' ? 1 : 2} />
        {step === 'form' ? (
          <form
            className="form-stack"
            onSubmit={(event) => {
              event.preventDefault();
              handleReview();
            }}
          >
            <div className="form-intro">
              <span className="form-pharmacy-chip">
                <Icon name="qr" size={14} />
                {qrPharmacy.name}
              </span>
              <p>{t('medicineSubtitle')}</p>
            </div>

            <div className="card form-card">
              <label className="field" htmlFor="medicine-name">
                <span className="field-label">{t('searchLabel')}</span>
                <div className="input-with-icon">
                  <span className="input-icon">
                    <Icon name="search" size={19} />
                  </span>
                  <input
                    id="medicine-name"
                    type="search"
                    value={medicineName}
                    onChange={(event) => {
                      setMedicineName(event.target.value);
                      if (error) setError('');
                    }}
                    placeholder={t('searchPlaceholder')}
                    autoComplete="off"
                    autoCapitalize="words"
                    inputMode="text"
                    enterKeyHint="next"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'medicine-error' : 'medicine-hint'}
                  />
                  {medicineName && (
                    <button
                      type="button"
                      className="input-clear"
                      aria-label={t('clearSearch')}
                      onClick={() => setMedicineName('')}
                    >
                      <Icon name="close" size={16} />
                    </button>
                  )}
                </div>
              </label>

              <p id="medicine-hint" className="field-hint">
                {t('manualHint')}
              </p>
              {error && (
                <p id="medicine-error" className="field-error" role="alert">
                  {error}
                </p>
              )}

              <div className="suggestions">
                <span className="suggestions-title">{t('suggestionsTitle')}</span>
                {suggestions.length > 0 ? (
                  <div className="suggestion-list">
                    {suggestions.map((medicine) => {
                      const active = matched?.id === medicine.id;
                      return (
                        <button
                          key={medicine.id}
                          type="button"
                          className={`suggestion-item${active ? ' is-selected' : ''}`}
                          onClick={() => {
                            setMedicineName(medicineLabel(medicine));
                            setError('');
                          }}
                        >
                          <span className="suggestion-main">
                            <strong>{medicine.name}</strong>
                            <small>
                              {medicine.strength} · {t(medicine.packKey)}
                            </small>
                          </span>
                          {active ? (
                            <Icon name="check" size={17} />
                          ) : (
                            <Icon name="plus" size={16} />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="field-hint">{t('noMatches')}</p>
                )}
              </div>

              {matched && (
                <div className="selected-pack">
                  <span>
                    {t('strengthLabel')}: {matched.strength}
                  </span>
                  <strong>{t(matched.packKey)}</strong>
                </div>
              )}
            </div>

            <div className="card form-card">
              <div className="qty-row">
                <div>
                  <span className="field-label">{t('quantityLabel')}</span>
                  <span className="field-hint block">
                    {matched ? `${matched.strength} · ${t(matched.packKey)}` : t('manualHint')}
                  </span>
                </div>
                <div className="stepper">
                  <button
                    type="button"
                    className="stepper-btn"
                    aria-label={t('qtyDecrease')}
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((current) => clampQty(current - 1))}
                  >
                    <Icon name="minus" size={18} />
                  </button>
                  <input
                    type="number"
                    className="stepper-input"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    min={1}
                    max={20}
                    value={quantity}
                    aria-label={t('quantityLabel')}
                    onChange={(event) => setQuantity(clampQty(Number(event.target.value)))}
                  />
                  <button
                    type="button"
                    className="stepper-btn"
                    aria-label={t('qtyIncrease')}
                    disabled={quantity >= 20}
                    onClick={() => setQuantity((current) => clampQty(current + 1))}
                  >
                    <Icon name="plus" size={18} />
                  </button>
                </div>
              </div>

              <label className="field" htmlFor="medicine-note">
                <span className="field-label">{t('noteLabel')}</span>
                <textarea
                  id="medicine-note"
                  rows={3}
                  maxLength={200}
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder={t('notePlaceholder')}
                  autoComplete="off"
                  enterKeyHint="done"
                />
                <span className="char-counter">{t('noteCounter', { count: note.length })}</span>
              </label>
            </div>

            <button type="submit" className="btn btn-primary btn-large form-submit">
              {t('reviewButton')}
              <Icon name="chevronRight" size={19} />
            </button>
          </form>
        ) : (
          <div className="form-stack">
            <div className="form-intro">
              <p>{t('reviewSubtitle')}</p>
            </div>

            <div className="card review-card">
              <div className="review-pharmacy">
                <Icon name="qr" size={16} />
                <span>{qrPharmacy.name}</span>
                <span className="review-demo">{t('demoShort')}</span>
              </div>
              <dl className="summary-list">
                <div className="summary-row">
                  <dt>{t('medicineSummary')}</dt>
                  <dd>{trimmed}</dd>
                </div>
                <div className="summary-row">
                  <dt>{t('quantitySummary')}</dt>
                  <dd>{quantity}</dd>
                </div>
                {matched && (
                  <div className="summary-row">
                    <dt>{t('packLabel')}</dt>
                    <dd>{t(matched.packKey)}</dd>
                  </div>
                )}
                <div className="summary-row">
                  <dt>{t('noteSummary')}</dt>
                  <dd>{note.trim() || t('noNote')}</dd>
                </div>
              </dl>
            </div>

            <div className="info-banner">
              <Icon name="info" size={18} />
              <p>{t('demoSubmitNote')}</p>
            </div>

            <div className="review-actions">
              <button type="button" className="btn btn-secondary" onClick={() => setStep('form')}>
                <Icon name="edit" size={17} />
                {t('edit')}
              </button>
              <button type="button" className="btn btn-primary" onClick={handleSubmit}>
                <Icon name="send" size={17} />
                {t('submitRequest')}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
