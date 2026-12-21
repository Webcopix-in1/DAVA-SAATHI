import { Icon } from './Icon';
import { useApp } from '../context/AppContext';

export function Stars({ value, size = 15 }: { value: number; size?: number }) {
  const rounded = Math.round(value);
  return (
    <span className="stars" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((index) => (
        <span key={index} className={`star${index <= rounded ? ' is-on' : ''}`}>
          <Icon name="star" size={size} />
        </span>
      ))}
    </span>
  );
}

interface StarInputProps {
  value: number;
  onChange: (value: number) => void;
}

export function StarInput({ value, onChange }: StarInputProps) {
  const { t } = useApp();
  return (
    <div className="star-input" role="radiogroup" aria-label={t('reviewStarsValue', { rating: value })}>
      {[1, 2, 3, 4, 5].map((star) => {
        const on = star <= value;
        return (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            aria-label={t('reviewStarAria', { rating: star })}
            className={`star-btn${on ? ' is-on' : ''}`}
            style={{ transitionDelay: on ? `${(star - 1) * 45}ms` : '0ms' }}
            onClick={() => onChange(star)}
          >
            <Icon name="star" size={32} />
          </button>
        );
      })}
    </div>
  );
}
