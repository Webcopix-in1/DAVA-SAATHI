import { useApp } from '../context/AppContext';

interface RequestStepsProps {
  firstLabel: string;
  current: 1 | 2 | 3;
}

export function RequestSteps({ firstLabel, current }: RequestStepsProps) {
  const { t } = useApp();
  const steps = [firstLabel, t('stepCheck'), t('stepSend')];

  return (
    <ol className="step-trail" aria-label={t('stepCheck')}>
      {steps.map((label, index) => {
        const number = index + 1;
        const state = number < current ? 'is-done' : number === current ? 'is-current' : '';
        return (
          <li key={label} className={`step-item ${state}`.trim()} aria-current={number === current ? 'step' : undefined}>
            <span className="step-number">{number < current ? '✓' : number}</span>
            <span className="step-label">{label}</span>
          </li>
        );
      })}
    </ol>
  );
}