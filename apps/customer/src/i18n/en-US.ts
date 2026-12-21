import { enIN, type TranslationKey } from './en-IN';

export const enUS: Record<TranslationKey, string> = {
  ...enIN,
  splashTagline: 'Your neighborhood pharmacy, one tap away',
  splashBody:
    'Scan the QR at your pharmacy to open its page and request medicines. This is a demo with fictional data.',
  splashBadge: 'Customer demo · Fictional data',
  sample2: 'Pill organizer sample',
  languageNote: 'Choose the language for the app text.',
  noLiveLocation: 'Location is not used or shared in this demo.',
};
