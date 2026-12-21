import { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { RequestSteps } from '../components/RequestSteps';
import { Icon } from '../components/Icon';
import {
  UNIT_KEYS,
  medicineLabel,
  medicines,
  quantityUnitLabel,
} from '../data/medicines';
import { generateDemoRequestId } from '../data/requests';
import type { Medicine, RequestItem, UnitKey } from '../types';

const clampQty = (value: number) =>
  Math.min(20, Math.max(1, Number.isFinite(value) ? Math.round(value) : 1));

function makeItemId(): string {
  return `item-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function MedicineRequestPage() {
  const { t, navigate, qrPharmacy, addRequest, playSuccess } = useApp();
  const [step, setStep] = useState<'form' | 'review'>('form');
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<RequestItem[]>([]);
  const [manualUnit, setManualUnit] = useState<UnitKey>('unitStrip');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const trimmed = query.trim();
  const exactMatch = useMemo(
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
        medicineLabel(medicine).toLowerCase().includes(term) ||
        medicine.id.includes(term.replace(/\s+/g, '-')),
    );
  }, [trimmed]);

  const isAdded = (medicine: Medicine) =>
    items.some((item) => item.medicineId === medicine.id);

  const handleBack = () => {
    if (step === 'review') {
      setStep('form');
    } else {
      navigate({ screen: 'home' });
    }
  };

  const addCatalogMedicine = (medicine: Medicine) => {
    setItems((current) => {
      const existing = current.find((item) => item.medicineId === medicine.id);
      if (existing) {
        return current.map((item) =>
          item.id === existing.id
            ? { ...item, quantity: clampQty(item.quantity + 1) }
            : item,
        );
      }
      return [
        ...current,
        {
          id: makeItemId(),
          name: medicine.name,
          strength: medicine.strength,
          unitKey: medicine.unitKey,
          quantity: 1,
          medicineId: medicine.id,
          packKey: medicine.packKey,
        },
      ];
    });
    setError('');
  };

  const addManualItem = () => {
    if (!trimmed) {
      setError(t('errorMedicine'));
      return;
    }
    setItems((current) => {
      const existing = current.find(
        (item) =>
          !item.medicineId &&
          item.name.toLowerCase() === trimmed.toLowerCase() &&
          item.unitKey === manualUnit,
      );
      if (existing) {
        return current.map((item) =>
          item.id === existing.id
            ? { ...item, quantity: clampQty(item.quantity + 1) }
            : item,
        );
      }
      return [
        ...current,
        {
          id: makeItemId(),
          name: trimmed,
          unitKey: manualUnit,
          quantity: 1,
        },
      ];
    });
    setQuery('');
    setError('');
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, quantity: clampQty(item.quantity + delta) } : item,
      ),
    );
  };

  const updateUnit = (id: string, unitKey: UnitKey) => {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, unitKey } : item)),
    );
  };

  const removeItem = (id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  };

  const handleReview = () => {
    if (items.length === 0) {
      setError(t('errorNoItems'));
      return;
    }
    setError('');
    setStep('review');
    window.setTimeout(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }, 0);
  };

  const handleSubmit = () => {
    if (items.length === 0) {
      setStep('form');
      setError(t('errorNoItems'));
      return;
    }
    const record = {
      id: generateDemoRequestId(),
      kind: 'medicine' as const,
      pharmacyId: qrPharmacy.id,
      createdAt: new Date().toISOString(),
      response: 'pending' as const,
      stage: 'none' as const,
      items,
      note: note.trim() ? note.trim() : undefined,
    };
    addRequest(record);
    playSuccess();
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
          <div className="form-stack">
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
                    value={query}
                    onChange={(event) => {
                      setQuery(event.target.value);
                      if (error) setError('');
                    }}
                    placeholder={t('searchPlaceholder')}
                    autoComplete="off"
                    autoCapitalize="words"
                    inputMode="text"
                    enterKeyHint="search"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'medicine-error' : 'medicine-hint'}
                  />
                  {query && (
                    <button
                      type="button"
                      className="input-clear"
                      aria-label={t('clearSearch')}
                      onClick={() => setQuery('')}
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
                      const added = isAdded(medicine);
                      return (
                        <button
                          key={medicine.id}
                          type="button"
                          className={`suggestion-item${added ? ' is-selected' : ''}`}
                          onClick={() => addCatalogMedicine(medicine)}
                        >
                          <span className="suggestion-main">
                            <strong>{medicine.name}</strong>
                            <small>
                              {medicine.strength} · {t(medicine.packKey)}
                            </small>
                          </span>
                          {added ? (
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

              {trimmed && !exactMatch && (
                <div className="manual-add">
                  <label className="unit-select-field" htmlFor="manual-unit">
                    <span className="field-label">{t('manualUnitLabel')}</span>
                    <select
                      id="manual-unit"
                      value={manualUnit}
                      onChange={(event) => setManualUnit(event.target.value as UnitKey)}
                    >
                      {UNIT_KEYS.map((unitKey) => (
                        <option key={unitKey} value={unitKey}>
                          {t(unitKey)}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button type="button" className="btn btn-secondary" onClick={addManualItem}>
                    <Icon name="plus" size={17} />
                    {t('addTypedItem', { name: trimmed })}
                  </button>
                </div>
              )}
            </div>

            <div className="card form-card">
              <div className="card-heading">
                <h2>{t('medItemsTitle')}</h2>
                <p>{items.length === 0 ? t('medItemsEmpty') : t('multipleHint')}</p>
              </div>

              {items.length > 0 && (
                <ul className="added-items">
                  {items.map((item) => {
                    const unitLabel = quantityUnitLabel(item.quantity, item.unitKey, t);
                    return (
                      <li key={item.id} className="added-item">
                        <div className="added-item-head">
                          <div className="added-item-info">
                            <strong>{item.name}</strong>
                            {(item.strength || item.packKey) && (
                              <span className="added-item-meta">
                                {[item.strength, item.packKey ? t(item.packKey) : null]
                                  .filter(Boolean)
                                  .join(' · ')}
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            className="icon-button soft danger"
                            aria-label={`${t('removeItem')}: ${item.name}`}
                            onClick={() => removeItem(item.id)}
                          >
                            <Icon name="trash" size={17} />
                          </button>
                        </div>
                        <div className="added-item-controls">
                          {!item.medicineId && (
                            <label className="unit-select-inline">
                              <span className="sr-only">{t('unitLabel')}</span>
                              <select
                                value={item.unitKey}
                                aria-label={t('unitLabel')}
                                onChange={(event) =>
                                  updateUnit(item.id, event.target.value as UnitKey)
                                }
                              >
                                {UNIT_KEYS.map((unitKey) => (
                                  <option key={unitKey} value={unitKey}>
                                    {t(unitKey)}
                                  </option>
                                ))}
                              </select>
                            </label>
                          )}
                          <div className="stepper compact">
                            <button
                              type="button"
                              className="stepper-btn"
                              aria-label={t('qtyDecrease')}
                              disabled={item.quantity <= 1}
                              onClick={() => updateQuantity(item.id, -1)}
                            >
                              <Icon name="minus" size={17} />
                            </button>
                            <span className="stepper-value" aria-live="polite">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              className="stepper-btn"
                              aria-label={t('qtyIncrease')}
                              disabled={item.quantity >= 20}
                              onClick={() => updateQuantity(item.id, 1)}
                            >
                              <Icon name="plus" size={17} />
                            </button>
                          </div>
                          <span className="added-item-unit">{unitLabel}</span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}

              <p className="micro-note">
                <Icon name="info" size={15} />
                {t('priceLaterNote')}
              </p>
            </div>

            <div className="card form-card">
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

            <button
              type="button"
              className="btn btn-primary btn-large form-submit"
              onClick={handleReview}
            >
              {t('reviewButton')}
              <Icon name="chevronRight" size={19} />
            </button>
          </div>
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

              <h2 className="review-section-title">{t('requestItemsTitle')}</h2>
              <ul className="summary-items">
                {items.map((item) => (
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
              <p className="micro-note">
                <Icon name="info" size={15} />
                {t('priceLaterNote')}
              </p>

              <dl className="summary-list">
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
