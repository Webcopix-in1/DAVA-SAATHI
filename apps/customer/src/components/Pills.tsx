import type { DemoStatus } from '../types';
import { useApp } from '../context/AppContext';

const statusKeyMap = {
  pending: 'statusPending',
  available: 'statusAvailable',
  unavailable: 'statusUnavailable',
  tomorrow: 'statusTomorrow',
} as const;

export function StatusPill({ status }: { status: DemoStatus }) {
  const { t } = useApp();
  return <span className={`status-pill status-${status}`}>{t(statusKeyMap[status])}</span>;
}

export function DemoBadge({ label }: { label?: string }) {
  const { t } = useApp();
  return <span className="demo-badge">{label ?? t('demoData')}</span>;
}

export function OpenPill({ isOpen, hasValidHours }: { isOpen: boolean; hasValidHours: boolean }) {
  const { t } = useApp();
  if (!hasValidHours) {
    return <span className="status-pill status-unknown">{t('statusUnknown')}</span>;
  }
  return (
    <span className={`status-pill ${isOpen ? 'status-open' : 'status-closed'}`}>
      <span className="dot" aria-hidden="true" />
      {isOpen ? t('statusOpen') : t('statusClosed')}
    </span>
  );
}
