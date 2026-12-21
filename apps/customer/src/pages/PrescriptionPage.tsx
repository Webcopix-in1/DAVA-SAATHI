import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { Icon } from '../components/Icon';
import { asset } from '../utils';
import { findSampleImage, sampleImages } from '../data/samples';
import { generateDemoRequestId } from '../data/requests';
import type { RequestRecord } from '../types';

export function PrescriptionPage() {
  const { t, navigate, qrPharmacy, addRequest, showToast } = useApp();
  const [step, setStep] = useState<'form' | 'review'>('form');
  const [selectedSrc, setSelectedSrc] = useState<string | null>(null);
  const [showChooser, setShowChooser] = useState(true);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const selectedSample = findSampleImage(selectedSrc ?? undefined);

  const handleBack = () => {
    if (step === 'review') {
      setStep('form');
    } else {
      navigate({ screen: 'home' });
    }
  };

  const chooseSample = (src: string) => {
    setSelectedSrc(src);
    setShowChooser(false);
    setError('');
  };

  const removeSample = () => {
    setSelectedSrc(null);
    setShowChooser(true);
    showToast(t('imageRemoved'));
  };

  const handleReview = () => {
    if (!selectedSrc) {
      setError(t('errorImage'));
      return;
    }
    setError('');
    setStep('review');
    window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 0);
  };

  const handleSubmit = () => {
    if (!selectedSrc) {
      setStep('form');
      setError(t('errorImage'));
      return;
    }
    const record: RequestRecord = {
      id: generateDemoRequestId(),
      kind: 'prescription',
      pharmacyId: qrPharmacy.id,
      createdAt: new Date().toISOString(),
      status: 'pending',
      sampleImage: selectedSrc,
      note: note.trim() ? note.trim() : undefined,
    };
    addRequest(record);
    navigate({ screen: 'confirmation', requestId: record.id, fromSubmit: true });
  };

  return (
    <div className="page form-page">
      <Header
        variant="form"
        title={step === 'form' ? t('prescriptionTitle') : t('prescriptionReviewTitle')}
        onBack={handleBack}
      />

      <main className="page-content form-content">
        {step === 'form' ? (
          <div className="form-stack">
            <div className="form-intro">
              <span className="form-pharmacy-chip">
                <Icon name="qr" size={14} />
                {qrPharmacy.name}
              </span>
              <p>{t('prescriptionSubtitle')}</p>
            </div>

            <div className="warning-card" role="note">
              <span className="warning-icon">
                <Icon name="shield" size={20} />
              </span>
              <div>
                <strong>{t('demoWarningTitle')}</strong>
                <p>{t('demoWarningBody')}</p>
              </div>
            </div>

            <div className="card form-card">
              <div className="card-heading">
                <h2>{t('chooseSample')}</h2>
                <p>{t('chooseSampleSub')}</p>
              </div>

              {!showChooser && selectedSample ? (
                <div className="sample-preview">
                  <div className="sample-preview-image-wrap">
                    <img
                      className="sample-preview-image"
                      src={asset(selectedSample.src)}
                      alt={t(selectedSample.labelKey)}
                    />
                    <span className="sample-preview-badge">{t('sampleBadge')}</span>
                  </div>
                  <div className="sample-preview-meta">
                    <div>
                      <span className="info-label">{t('selectedLabel')}</span>
                      <strong>{t(selectedSample.labelKey)}</strong>
                    </div>
                    <div className="sample-preview-actions">
                      <button
                        type="button"
                        className="btn btn-secondary btn-small"
                        onClick={() => setShowChooser(true)}
                      >
                        <Icon name="image" size={16} />
                        {t('replace')}
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost-danger btn-small"
                        onClick={removeSample}
                      >
                        <Icon name="trash" size={16} />
                        {t('remove')}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="sample-grid">
                  {sampleImages.map((sample) => (
                    <button
                      key={sample.id}
                      type="button"
                      className={`sample-option${selectedSrc === sample.src ? ' is-selected' : ''}`}
                      onClick={() => chooseSample(sample.src)}
                    >
                      <img src={asset(sample.src)} alt={t(sample.labelKey)} loading="lazy" />
                      <span className="sample-option-label">{t(sample.labelKey)}</span>
                    </button>
                  ))}
                </div>
              )}

              {error && (
                <p className="field-error" role="alert">
                  {error}
                </p>
              )}

              <p className="micro-note">
                <Icon name="info" size={15} />
                {t('realUploadDisabled')}
              </p>
            </div>

            <div className="card form-card">
              <label className="field" htmlFor="prescription-note">
                <span className="field-label">{t('prescriptionNoteLabel')}</span>
                <textarea
                  id="prescription-note"
                  rows={4}
                  maxLength={200}
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder={t('prescriptionNotePlaceholder')}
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
              <p>{t('prescriptionReviewSubtitle')}</p>
            </div>

            <div className="card review-card">
              <div className="review-pharmacy">
                <Icon name="qr" size={16} />
                <span>{qrPharmacy.name}</span>
                <span className="review-demo">{t('demoShort')}</span>
              </div>
              {selectedSample && (
                <div className="review-sample">
                  <img
                    src={asset(selectedSample.src)}
                    alt={t(selectedSample.labelKey)}
                  />
                  <div>
                    <span className="info-label">{t('summaryImage')}</span>
                    <strong>{t(selectedSample.labelKey)}</strong>
                    <span className="sample-preview-badge inline">{t('sampleBadge')}</span>
                  </div>
                </div>
              )}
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
                <Icon name="edit" size={16} />
                {t('edit')}
              </button>
              <button type="button" className="btn btn-primary" onClick={handleSubmit}>
                <Icon name="send" size={16} />
                {t('submitRequest')}
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
