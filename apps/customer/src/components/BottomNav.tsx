import { useApp } from '../context/AppContext';
import type { ScreenName } from '../types';
import { Icon, type IconName } from './Icon';

interface NavItem {
  screen: ScreenName;
  labelKey: 'home' | 'myRequests' | 'nearbyShops' | 'help';
  icon: IconName;
}

const items: NavItem[] = [
  { screen: 'home', labelKey: 'home', icon: 'home' },
  { screen: 'requests', labelKey: 'myRequests', icon: 'requests' },
  { screen: 'nearby', labelKey: 'nearbyShops', icon: 'nearby' },
  { screen: 'help', labelKey: 'help', icon: 'help' },
];

export function BottomNav() {
  const { route, navigate, t } = useApp();
  const visible = items.some((item) => item.screen === route.screen);
  if (!visible) return null;

  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      <div className="bottom-nav-inner">
        {items.map((item) => {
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
        })}
      </div>
    </nav>
  );
}
