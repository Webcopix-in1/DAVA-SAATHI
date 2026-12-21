import { useApp } from '../context/AppContext';
import { Icon, Logo } from '../components/Icon';

export function SplashPage() {
  const { t, navigate } = useApp();

  return (
    <main className="splash-screen">
      <div className="splash-orb splash-orb-one" aria-hidden="true" />
      <div className="splash-orb splash-orb-two" aria-hidden="true" />
      <div className="splash-floating splash-floating-one" aria-hidden="true">
        <Icon name="pill" size={22} />
      </div>
      <div className="splash-floating splash-floating-two" aria-hidden="true">
        <Icon name="sparkle" size={20} />
      </div>

      <div className="splash-content">
        <div className="splash-logo-wrap">
          <Logo size={88} />
        </div>
        <span className="splash-badge">{t('splashBadge')}</span>
        <h1 className="splash-title">{t('appName')}</h1>
        <p className="splash-tagline">{t('splashTagline')}</p>
        <p className="splash-body">{t('splashBody')}</p>
      </div>

      <div className="splash-actions">
        <button type="button" className="btn btn-primary btn-large" onClick={() => navigate({ screen: 'home' })}>
          {t('getStarted')}
          <Icon name="chevronRight" size={19} />
        </button>
        <p className="splash-footnote">{t('footerNote')}</p>
      </div>
    </main>
  );
}
