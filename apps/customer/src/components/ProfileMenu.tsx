import { useCallback, useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { LOCALES } from '../i18n';
import { Icon } from './Icon';
import { Modal } from './Modal';

export function ProfileMenu() {
  const {
    t,
    profileMenuOpen,
    setProfileMenuOpen,
    profile,
    setProfile,
    locale,
    setLocale,
    notifications,
    setNotifications,
    soundOn,
    setSoundOn,
    deleteProfileData,
    deleteAccount,
    resetDemo,
    signOut,
    showToast,
  } = useApp();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [canScrollMore, setCanScrollMore] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const updateScrollCue = useCallback(() => {
    const element = scrollRef.current;
    if (!element) {
      setCanScrollMore(false);
      return;
    }
    setCanScrollMore(element.scrollHeight - element.scrollTop - element.clientHeight > 16);
  }, []);

  useEffect(() => {
    if (profileMenuOpen) {
      setName(profile.name);
      setPhone(profile.phone);
      setEditing(false);
      setDeleteOpen(false);
    }
  }, [profileMenuOpen, profile.name, profile.phone]);

  useEffect(() => {
    if (!profileMenuOpen) return undefined;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setProfileMenuOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    document.body.classList.add('drawer-open');
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.classList.remove('drawer-open');
    };
  }, [profileMenuOpen, setProfileMenuOpen]);

  useEffect(() => {
    if (!profileMenuOpen) return undefined;
    const frame = window.requestAnimationFrame(updateScrollCue);
    const element = scrollRef.current;
    const observer = element ? new ResizeObserver(updateScrollCue) : null;
    if (element && observer) observer.observe(element);
    window.addEventListener('resize', updateScrollCue);
    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('resize', updateScrollCue);
    };
  }, [profileMenuOpen, editing, locale, updateScrollCue]);

  if (!profileMenuOpen) return null;

  const initial = profile.name.trim().charAt(0).toUpperCase();

  const handleSave = () => {
    setProfile({ name: name.trim(), phone: phone.trim() });
    setEditing(false);
    showToast(t('profileSaved'));
    window.setTimeout(updateScrollCue, 50);
  };

  const handleReset = () => {
    resetDemo();
    setProfileMenuOpen(false);
    showToast(t('resetDone'));
  };

  const handleSignOut = () => {
    signOut();
    setProfileMenuOpen(false);
    showToast(t('signedOut'));
  };

  const handleDeleteProfile = () => {
    deleteProfileData();
    setProfileMenuOpen(false);
    showToast(t('profileDataDeleted'));
  };

  const handleDeleteAccount = () => {
    deleteAccount();
    setDeleteOpen(false);
    setProfileMenuOpen(false);
    showToast(t('accountDeleted'));
  };

  const hasProfile = Boolean(profile.name.trim() || profile.phone.trim());

  const handleScrollMore = () => {
    scrollRef.current?.scrollBy({ top: 190, behavior: 'smooth' });
  };

  return (
    <>
      <div
        className="drawer-backdrop"
        role="presentation"
        onClick={() => setProfileMenuOpen(false)}
      >
        <aside
          className="drawer"
          role="dialog"
          aria-modal="true"
          aria-label={t('menuTitle')}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="drawer-top">
            <span className="drawer-title">{t('menuTitle')}</span>
            <button
              type="button"
              className="icon-button soft"
              aria-label={t('close')}
              onClick={() => setProfileMenuOpen(false)}
            >
              <Icon name="close" size={18} />
            </button>
          </div>

          <div className={`drawer-body${canScrollMore ? ' has-more' : ''}`}>
            <div className="drawer-scroll" ref={scrollRef} onScroll={updateScrollCue}>
              <h3 className="drawer-group-label">{t('sectionProfile')}</h3>

              <section className="drawer-profile-card">
                <div className="drawer-avatar" aria-hidden="true">
                  {initial ? initial : <Icon name="user" size={24} />}
                </div>
                <div className="drawer-profile-info">
                  <strong>{profile.name.trim() || t('guest')}</strong>
                  <span>{profile.phone.trim() || t('browsingGuest')}</span>
                </div>
              </section>
              <p className="drawer-hint">{t('profileOptionalNote')}</p>

              {editing ? (
                <div className="drawer-form">
                  <label className="field">
                    <span className="field-label">
                      {t('nameLabel')} <em>{t('optionalTag')}</em>
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder={t('namePlaceholder')}
                      autoComplete="name"
                      inputMode="text"
                      enterKeyHint="next"
                    />
                  </label>
                  <label className="field">
                    <span className="field-label">
                      {t('phoneLabel')} <em>{t('optionalTag')}</em>
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder={t('phonePlaceholder')}
                      autoComplete="tel"
                      inputMode="tel"
                      enterKeyHint="done"
                    />
                  </label>
                  <button type="button" className="btn btn-primary btn-small" onClick={handleSave}>
                    {t('saveProfile')}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  className="drawer-row"
                  onClick={() => setEditing(true)}
                >
                  <span className="drawer-row-icon">
                    <Icon name="edit" size={19} />
                  </span>
                  <span>{t('addOptionalInfo')}</span>
                  <Icon name="chevronRight" size={17} />
                </button>
              )}

              {hasProfile && (
                <button
                  type="button"
                  className="drawer-row drawer-row-danger"
                  onClick={handleDeleteProfile}
                >
                  <span className="drawer-row-icon">
                    <Icon name="trash" size={19} />
                  </span>
                  <span>{t('deleteProfileData')}</span>
                </button>
              )}

              <div className="drawer-divider" />
              <h3 className="drawer-group-label">{t('sectionPreferences')}</h3>

              <section className="drawer-section">
                <div className="drawer-section-title">
                  <Icon name="globe" size={18} />
                  <span>{t('language')}</span>
                </div>
                <p className="drawer-hint">{t('languageNote')}</p>
                <div className="segmented-vertical" role="radiogroup" aria-label={t('language')}>
                  {LOCALES.map((item) => {
                    const selected = locale === item.code;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        className={`segmented-option${selected ? ' is-selected' : ''}`}
                        onClick={() => setLocale(item.code)}
                      >
                        <span>{t(item.labelKey)}</span>
                        {selected && <Icon name="check" size={17} />}
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="drawer-section">
                <div className="drawer-section-title">
                  <Icon name="bell" size={18} />
                  <span>{t('notificationPreference')}</span>
                </div>
                <label className="switch-row">
                  <span>
                    <strong>{t('notifTitle')}</strong>
                    <small>{t('notifNote')}</small>
                  </span>
                  <input
                    type="checkbox"
                    role="switch"
                    checked={notifications}
                    onChange={(event) => setNotifications(event.target.checked)}
                  />
                  <span className="switch-track" aria-hidden="true" />
                </label>
              </section>

              <section className="drawer-section">
                <div className="drawer-section-title">
                  <Icon name="volume" size={18} />
                  <span>{t('soundPreference')}</span>
                </div>
                <label className="switch-row">
                  <span>
                    <strong>{t('soundTitle')}</strong>
                    <small>{t('soundNote')}</small>
                  </span>
                  <input
                    type="checkbox"
                    role="switch"
                    checked={soundOn}
                    onChange={(event) => setSoundOn(event.target.checked)}
                  />
                  <span className="switch-track" aria-hidden="true" />
                </label>
              </section>

              <div className="drawer-divider" />
              <h3 className="drawer-group-label">{t('sectionMore')}</h3>

              <button type="button" className="drawer-row" onClick={() => setPrivacyOpen(true)}>
                <span className="drawer-row-icon">
                  <Icon name="shield" size={19} />
                </span>
                <span>{t('helpPrivacy')}</span>
                <Icon name="chevronRight" size={17} />
              </button>
              <button type="button" className="drawer-row" onClick={handleReset}>
                <span className="drawer-row-icon">
                  <Icon name="reset" size={19} />
                </span>
                <span>{t('demoReset')}</span>
              </button>
              <button
                type="button"
                className="drawer-row drawer-row-danger"
                onClick={() => setDeleteOpen(true)}
              >
                <span className="drawer-row-icon">
                  <Icon name="trash" size={19} />
                </span>
                <span>{t('deleteAccount')}</span>
              </button>
              <button type="button" className="drawer-row drawer-row-danger" onClick={handleSignOut}>
                <span className="drawer-row-icon">
                  <Icon name="logout" size={19} />
                </span>
                <span>{t('signOut')}</span>
              </button>

              <p className="drawer-footnote">{t('fictionalData')}</p>
            </div>

            {canScrollMore && (
              <button
                type="button"
                className="drawer-scroll-cue"
                onClick={handleScrollMore}
                aria-label={t('scrollForMore')}
              >
                <span>{t('scrollForMore')}</span>
                <span className="drawer-scroll-cue-icon" aria-hidden="true">
                  <Icon name="chevronRight" size={14} />
                </span>
              </button>
            )}
          </div>
        </aside>
      </div>

      <Modal
        open={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
        title={t('privacyTitle')}
        closeLabel={t('close')}
      >
        <div className="privacy-body">
          <p>{t('privacyBody1')}</p>
          <p>{t('privacyBody2')}</p>
          <p>{t('privacyBody3')}</p>
          <p>{t('privacyBody4')}</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setPrivacyOpen(false)}>
          {t('privacyClose')}
        </button>
      </Modal>

      <Modal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title={t('deleteAccountConfirmTitle')}
        closeLabel={t('close')}
      >
        <div className="privacy-body">
          <p>{t('deleteAccountConfirmBody')}</p>
        </div>
        <div className="confirm-modal-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setDeleteOpen(false)}
          >
            {t('deleteAccountKeep')}
          </button>
          <button
            type="button"
            className="btn btn-ghost-danger"
            onClick={handleDeleteAccount}
          >
            <Icon name="trash" size={17} />
            {t('deleteAccountConfirmButton')}
          </button>
        </div>
      </Modal>
    </>
  );
}