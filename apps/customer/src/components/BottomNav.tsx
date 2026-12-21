import { useApp } from '../context/AppContext';
import type { ScreenName } from '../types';
import { Icon, type IconName } from './Icon';

interface NavItem {
  screen: ScreenName;
  labelKey: 'home' | 'myRequests' | 'nearbyShops' | 'help';
  icon: IconName;
}

const leftItems: NavItem[] = [
  { screen: 'home', labelKey: 'home', icon: 'home' },
  { screen: 'requests', labelKey: 'myRequests', icon: 'requests' },
];

const rightItems: NavItem[] = [
  { screen: 'nearby', labelKey: 'nearbyShops', icon: 'nearby' },
  { screen: 'help', labelKey: 'help', icon: 'help' },
];

const allScreens = [...leftItems, ...rightItems].map((item) => item.screen);

export function BottomNav() {
  const { route, navigate, t } = useApp();
  if (!allScreens.includes(route.screen)) return null;

  const renderItem = (item: NavItem) => {
    const active = route.screen === item.screen;
    return (
      <button
        key={item.screen}
        type="button"
        className={`nav-item${active ? ' is-active' : ''}`}
        aria-current={active ? 'page' : undefined}
        onClick={() => navigate({ screen: item.screen })}
      >
        <span className="nav-icon">
          <Icon name={item.icon} size={21} />
        </span>
        <span className="nav-label">{t(item.labelKey)}</span>
      </button>
    );
  };

  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      <div className="bottom-nav-inner">
        {leftItems.map(renderItem)}
        <button
          type="button"
          className="nav-item nav-scan"
          aria-label={t('scanPrescriptionAria')}
          onClick={() => navigate({ screen: 'prescription' })}
        >
          <span className="nav-scan-orb">
            <Icon name="scanDoc" size={25} />
          </span>
          <span className="nav-label">{t('navScan')}</span>
        </button>
        {rightItems.map(renderItem)}
      </div>
    </nav>
  );
}
