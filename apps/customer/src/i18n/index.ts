import { enIN, type TranslationKey } from './en-IN';
import { hinglish } from './hinglish';
import { hiIN } from './hi-IN';
import { enUS } from './en-US';

export type Locale = 'hi-Latn' | 'hi-IN' | 'en-US';

export const DEFAULT_LOCALE: Locale = 'hi-Latn';

export const LOCALES: { code: Locale; labelKey: TranslationKey }[] = [
  { code: 'hi-Latn', labelKey: 'langHinglish' },
  { code: 'hi-IN', labelKey: 'langHiIn' },
  { code: 'en-US', labelKey: 'langEnUs' },
];

export const dictionaries: Record<Locale, Record<TranslationKey, string>> = {
  'hi-Latn': hinglish,
  'hi-IN': hiIN,
  'en-US': enUS,
};

export type { TranslationKey };

export function translate(
  locale: Locale,
  key: TranslationKey,
  vars?: Record<string, string | number>,
): string {
  let value = dictionaries[locale][key] ?? hinglish[key] ?? enIN[key] ?? key;
  if (vars) {
    for (const [name, replacement] of Object.entries(vars)) {
      value = value.replace(new RegExp(`\\{${name}\\}`, 'g'), String(replacement));
    }
  }
  return value;
}
