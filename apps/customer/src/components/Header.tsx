import { useApp } from '../context/AppContext';
import { Icon, Logo } from './Icon';

interface HeaderProps {
  variant?: 'main' | 'form';
  title?: string;
  onBack?: () => void;
}

export function Header({ variant = 'main', title, onBack }: HeaderProps) {
  const { t, profile, setProfileMenuOpen, navigate } = useApp();
  const initial = profile.name.trim().charAt(0).toUpperCase();

  if (variant === 'form') {
    return (
      <header className="form-header">
        <button
          type="button"
          className="icon-button soft"
          aria-label={t('back')}
          onClick={onBack ?? (() => navigate({ screen: 'home' }))}
        >
          <Icon name="arrowLeft" size={20} />
        </button>
        <h1 className="form-header-title">{title}</h1>
        <span className="form-header-spacer" aria-hidden="true" />
      </header>
    );
  }

  return (
    <header className="app-header">
      <button
        type="button"
        className="brand-button"
        onClick={() => navigate({ screen: 'home' })}
        aria-label={t('appName')}
      >
        <Logo size={38} />
        <span className="brand-text">
          <span className="brand-name">{t('appShort')}</span>
          <span className="brand-sub">{t('customerDemo')}</span>
        </span>
      </button>
      <button
        type="button"
        className="avatar-button"
        aria-label={t('menuAria')}
        onClick={() => setProfileMenuOpen(true)}
      >
        {initial ? (
          <span aria-hidden="true">{initial}</span>
        ) : (
          <Icon name="user" size={20} />
        )}
      </button>
    </header>
  );
}
