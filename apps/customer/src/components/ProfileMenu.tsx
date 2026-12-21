import { useEffect, useState } from 'react';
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
    resetDemo,
    signOut,
    showToast,
  } = useApp();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    if (profileMenuOpen) {
      setName(profile.name);
      setPhone(profile.phone);
      setEditing(false);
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

  if (!profileMenuOpen) return null;

  const initial = profile.name.trim().charAt(0).toUpperCase();

  const handleSave = () => {
    setProfile({ name: name.trim(), phone: phone.trim() });
    setEditing(false);
    showToast(t('profileSaved'));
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
          aria-label={t('profile')}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="drawer-top">
            <span className="drawer-title">{t('profile')}</span>
            <button
              type="button"
              className="icon-button soft"
              aria-label={t('close')}
              onClick={() => setProfileMenuOpen(false)}
            >
              <Icon name="close" size={18} />
            </button>
          </div>

          <div className="drawer-scroll">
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

            <div className="drawer-divider" />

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

            <div className="drawer-divider" />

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

            <div className="drawer-divider" />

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
            <button type="button" className="drawer-row drawer-row-danger" onClick={handleSignOut}>
              <span className="drawer-row-icon">
                <Icon name="logout" size={19} />
              </span>
              <span>{t('signOut')}</span>
            </button>

            <p className="drawer-footnote">{t('fictionalData')}</p>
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
    </>
  );
}
