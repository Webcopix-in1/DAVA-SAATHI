import { enIN, type TranslationKey } from './en-IN';
import { hiIN } from './hi-IN';
import { enUS } from './en-US';

export type Locale = 'en-IN' | 'hi-IN' | 'en-US';

export const LOCALES: { code: Locale; labelKey: TranslationKey }[] = [
  { code: 'en-IN', labelKey: 'langEnIn' },
  { code: 'hi-IN', labelKey: 'langHiIn' },
  { code: 'en-US', labelKey: 'langEnUs' },
];

export const dictionaries: Record<Locale, Record<TranslationKey, string>> = {
  'en-IN': enIN,
  'hi-IN': hiIN,
  'en-US': enUS,
};

export type { TranslationKey };

export function translate(
  locale: Locale,
  key: TranslationKey,
  vars?: Record<string, string | number>,
): string {
  let value = dictionaries[locale][key] ?? enIN[key] ?? key;
  if (vars) {
    for (const [name, replacement] of Object.entries(vars)) {
      value = value.replace(new RegExp(`\\{${name}\\}`, 'g'), String(replacement));
    }
  }
  return value;
}
