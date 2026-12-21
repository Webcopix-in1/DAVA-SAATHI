import { useApp } from '../context/AppContext';
import { Icon } from './Icon';
import type { RequestRecord } from '../types';
import { getTrackerState } from '../data/order';
import type { TranslationKey } from '../i18n';

const STEP_KEYS: TranslationKey[] = [
  'stepRequestSent',
  'stepShopConfirmed',
  'stepOnlinePayment',
  'stepPreparing',
  'stepReady',
  'stepCollected',
];

export function PickupTracker({ request }: { request: RequestRecord }) {
  const { t } = useApp();
  const { states } = getTrackerState(request);

  return (
    <ol className="pickup-tracker" aria-label={t('trackerTitle')}>
      {STEP_KEYS.map((key, index) => {
        const state = states[index];
        const stoppedNote =
          state === 'stopped'
            ? request.response === 'unavailable'
              ? t('statusUnavailable')
              : t('statusTomorrow')
            : null;
        return (
          <li
            key={key}
            data-step={index}
            className={`tracker-step is-${state}`}
            aria-current={state === 'current' ? 'step' : undefined}
          >
            <span className="tracker-dot" aria-hidden="true">
              {state === 'done' ? (
                <Icon name="check" size={13} />
              ) : state === 'stopped' ? (
                <Icon name="close" size={12} />
              ) : state === 'current' ? (
                <span className="tracker-dot-live" />
              ) : (
                index + 1
              )}
            </span>
            <span className="tracker-text">
              <span className="tracker-label">{t(key)}</span>
              {stoppedNote && <em className="tracker-sub">{stoppedNote}</em>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
