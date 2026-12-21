import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';

const NAV_SCREENS = ['home', 'requests', 'nearby', 'help'];

export function UndoBanner() {
  const { undo, clearUndo, t, route } = useApp();
  const [remaining, setRemaining] = useState(60);

  useEffect(() => {
    if (!undo) return undefined;
    const tick = () => {
      const left = Math.max(0, Math.ceil((undo.expiresAt - Date.now()) / 1000));
      setRemaining(left);
      if (left <= 0) clearUndo(undo.token);
    };
    tick();
    const interval = window.setInterval(tick, 250);
    return () => window.clearInterval(interval);
  }, [undo, clearUndo]);

  if (!undo) return null;

  const hasNav = NAV_SCREENS.includes(route.screen);
  const progress = Math.max(0, Math.min(100, (remaining / 60) * 100));

  return (
    <div
      className={`undo-banner${hasNav ? ' with-nav' : ''}`}
      role="status"
      aria-live="polite"
    >
      <div className="undo-banner-main">
        <span className="undo-message">{t(undo.messageKey)}</span>
        <span className="undo-meta">
          <span className="undo-timer" aria-label={t('undoCountdownAria', { seconds: remaining })}>
            {t('secondsLeft', { seconds: remaining })}
          </span>
        </span>
      </div>
      <div className="undo-progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>
      <button
        type="button"
        className="undo-button"
        onClick={() => {
          undo.restore();
          clearUndo(undo.token);
        }}
      >
        {t('undo')}
      </button>
    </div>
  );
}
