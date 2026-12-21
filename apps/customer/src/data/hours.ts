import type { Pharmacy } from '../types';
import type { Locale } from '../i18n';

export interface OpenStatus {
  hasValidHours: boolean;
  is24Hours: boolean;
  isOpen: boolean;
  closingInMinutes: number | null;
  opensAtMinutes: number | null;
  openMinutes: number | null;
  closeMinutes: number | null;
}

const TIME_PATTERN = /^(\d{1,2}):(\d{2})$/;

export function parseTimeToMinutes(value: string | undefined): number | null {
  if (!value) return null;
  const match = TIME_PATTERN.exec(value.trim());
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (!Number.isInteger(hours) || !Number.isInteger(minutes)) return null;
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;
  return hours * 60 + minutes;
}

export function getOpenStatus(pharmacy: Pharmacy, now: Date = new Date()): OpenStatus {
  const openMinutes = parseTimeToMinutes(pharmacy.hours?.open);
  const closeMinutes = parseTimeToMinutes(pharmacy.hours?.close);

  if (openMinutes === null || closeMinutes === null || openMinutes >= closeMinutes) {
    return {
      hasValidHours: false,
      is24Hours: false,
      isOpen: false,
      closingInMinutes: null,
      opensAtMinutes: null,
      openMinutes,
      closeMinutes,
    };
  }

  const current = now.getHours() * 60 + now.getMinutes();
  const isOpen = current >= openMinutes && current < closeMinutes;
  const is24Hours = openMinutes === 0 && closeMinutes >= 23 * 60 + 59;
  return {
    hasValidHours: true,
    is24Hours,
    isOpen,
    closingInMinutes: isOpen ? closeMinutes - current : null,
    opensAtMinutes: isOpen ? null : openMinutes,
    openMinutes,
    closeMinutes,
  };
}

export function formatTime(minutes: number | null): string {
  if (minutes === null) return '';
  const normalized = ((minutes % 1440) + 1440) % 1440;
  const hours24 = Math.floor(normalized / 60);
  const mins = normalized % 60;
  const suffix = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${String(mins).padStart(2, '0')} ${suffix}`;
}

export function formatDuration(
  minutes: number,
  t: (key: 'timeMinutesShort' | 'timeHoursShort' | 'timeHoursMinutes', vars?: Record<string, string | number>) => string,
): string {
  const safe = Math.max(1, Math.round(minutes));
  const hours = Math.floor(safe / 60);
  const mins = safe % 60;
  if (hours === 0) return t('timeMinutesShort', { m: mins });
  if (mins === 0) return t('timeHoursShort', { h: hours });
  return t('timeHoursMinutes', { h: hours, m: mins });
}

export function formatHoursRange(pharmacy: Pharmacy, allDayLabel = '24 hours'): string {
  const { open, close } = pharmacy.hours ?? {};
  const openMinutes = parseTimeToMinutes(open);
  const closeMinutes = parseTimeToMinutes(close);
  if (openMinutes === null || closeMinutes === null) return '';
  if (openMinutes === 0 && closeMinutes >= 23 * 60 + 59) return allDayLabel;
  return `${formatTime(openMinutes)} – ${formatTime(closeMinutes)}`;
}

export function formatDate(iso: string, locale: Locale): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  try {
    return new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(date);
  } catch {
    return date.toLocaleDateString();
  }
}
