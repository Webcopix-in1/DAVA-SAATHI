import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/Header';
import { RequestSteps } from '../components/RequestSteps';
import { Icon } from '../components/Icon';
import { asset } from '../utils';
import { sampleImages } from '../data/samples';
import { generateDemoRequestId } from '../data/requests';
import type { RequestRecord } from '../types';

interface SelectedPhoto {
  src: string;
  label: string;
  kind: 'sample' | 'local';
}

export function PrescriptionPage() {
  const { t, navigate, qrPharmacy, addRequest, showToast, playSuccess } = useApp();
  const [step, setStep] = useState<'form' | 'review'>('form');
  const [selected, setSelected] = useState<SelectedPhoto | null>(null);
  const [showChooser, setShowChooser] = useState(true);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const objectUrlRef = useRef<string | null>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  useEffect(
    () => () => {
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    },
    [],
  );

  const handleBack = () => {
    if (step === 'review') {
      setStep('form');
    } else {
      navigate({ screen: 'home' });
    }
  };

  const chooseSample = (src: string, label: string) => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    setSelected({ src, label, kind: 'sample' });
    setShowChooser(false);
    setError('');
  };

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError(t('errorImage'));
      return;
    }
    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    const url = URL.createObjectURL(file);
    objectUrlRef.current = url;
    setSelected({ src: url, label: file.name || t('localPhotoLabel'), kind: 'local' });
    setShowChooser(false);
    setError('');
  };

  const clearPhoto = () => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    setSelected(null);
    setShowChooser(true);
    showToast(t('imageRemoved'));
  };

  const handleReview = () => {
    if (!selected) {
      setError(t('errorImage'));
      return;
    }
    setError('');
    setStep('review');
    window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 0);
  };

  const handleSubmit = () => {
    if (!selected) {
      setStep('form');
      setError(t('errorImage'));
      return;
    }
    const record: RequestRecord = {
      id: generateDemoRequestId(),
      kind: 'prescription',
      pharmacyId: qrPharmacy.id,
      createdAt: new Date().toISOString(),
      response: 'pending',
      stage: 'none',
      items: [],
      sampleImage: selected.kind === 'sample' ? selected.src : 'local-demo',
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
        title={step === 'form' ? t('prescriptionTitle') : t('prescriptionReviewTitle')}
        onBack={handleBack}
      />

      <main className="page-content form-content">
        <RequestSteps firstLabel={t('stepChoosePhoto')} current={step === 'form' ? 1 : 2} />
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
                <h2>{t('uploadOptionsTitle')}</h2>
                <p>{t('uploadOptionsSub')}</p>
              </div>

              {showChooser || !selected ? (
                <>
                  <div className="upload-choices">
                    <button
                      type="button"
                      className="upload-choice"
                      onClick={() => cameraInputRef.current?.click()}
                    >
                      <span className="upload-choice-icon">
                        <Icon name="camera" size={24} />
                      </span>
                      <strong>{t('cameraOption')}</strong>
                      <small>{t('cameraOptionSub')}</small>
                    </button>
                    <button
                      type="button"
                      className="upload-choice"
                      onClick={() => galleryInputRef.current?.click()}
                    >
                      <span className="upload-choice-icon">
                        <Icon name="image" size={24} />
                      </span>
                      <strong>{t('galleryOption')}</strong>
                      <small>{t('galleryOptionSub')}</small>
                    </button>
                  </div>

                  <input
                    ref={cameraInputRef}
                    className="visually-hidden-input"
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={(event) => {
                      handleFile(event.target.files?.[0]);
                      event.target.value = '';
                    }}
                  />
                  <input
                    ref={galleryInputRef}
                    className="visually-hidden-input"
                    type="file"
                    accept="image/*"
                    onChange={(event) => {
                      handleFile(event.target.files?.[0]);
                      event.target.value = '';
                    }}
                  />

                  <div className="sample-block">
                    <span className="suggestions-title">{t('orChooseSample')}</span>
                    <div className="sample-grid">
                      {sampleImages.map((sample) => (
                        <button
                          key={sample.id}
                          type="button"
                          className="sample-option"
                          onClick={() => chooseSample(sample.src, t(sample.labelKey))}
                        >
                          <img src={asset(sample.src)} alt={t(sample.labelKey)} width={800} height={528} loading="lazy" decoding="async" />
                          <span className="sample-option-label">{t(sample.labelKey)}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <div className="sample-preview">
                  <div className="sample-preview-image-wrap">
                    <img
                      className="sample-preview-image"
                      src={selected.src}
                      alt={selected.kind === 'local' ? t('localPhotoAlt') : selected.label}
                      decoding="async"
                    />
                    <span className="sample-preview-badge">
                      {selected.kind === 'local' ? t('localPreviewBadge') : t('sampleBadge')}
                    </span>
                  </div>
                  <div className="sample-preview-meta">
                    <div>
                      <span className="info-label">
                        {selected.kind === 'local' ? t('localPhotoLabel') : t('selectedLabel')}
                      </span>
                      <strong>{selected.label}</strong>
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
                        onClick={clearPhoto}
                      >
                        <Icon name="trash" size={16} />
                        {t('remove')}
                      </button>
                    </div>
                  </div>
                  {selected.kind === 'local' && (
                    <p className="micro-note local-note">
                      <Icon name="info" size={15} />
                      {t('localPreviewNote')}
                    </p>
                  )}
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
              {selected && (
                <div className="review-sample">
                  <img
                    src={selected.src}
                    alt={selected.kind === 'local' ? t('localPhotoAlt') : selected.label}
                  />
                  <div>
                    <span className="info-label">
                      {selected.kind === 'local' ? t('summaryLocalImage') : t('summaryImage')}
                    </span>
                    <strong>{selected.label}</strong>
                    <span className="sample-preview-badge inline">
                      {selected.kind === 'local' ? t('localPreviewBadge') : t('sampleBadge')}
                    </span>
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