import type { TranslationKey } from '../i18n';

export interface FaqItem {
  id: 'hours' | 'medicine' | 'status' | 'contact';
  questionKey: TranslationKey;
  answerKey: TranslationKey;
}

export const faqItems: FaqItem[] = [
  { id: 'hours', questionKey: 'faqHoursQ', answerKey: 'faqHoursA' },
  { id: 'medicine', questionKey: 'faqMedicineQ', answerKey: 'faqMedicineA' },
  { id: 'status', questionKey: 'faqStatusQ', answerKey: 'faqStatusA' },
  { id: 'contact', questionKey: 'faqContactQ', answerKey: 'faqContactA' },
];

interface KeywordRule {
  keywords: string[];
  answerKey: TranslationKey;
}

export const faqAnswerKeys = {
  hours: 'faqHoursA',
  medicine: 'faqMedicineA',
  status: 'faqStatusA',
  contact: 'faqContactA',
  prescription: 'botPrescriptionA',
  privacy: 'botPrivacyA',
  greeting: 'botGreetingsA',
  fallback: 'botFallback',
} as const;

const keywordRules: KeywordRule[] = [
  {
    keywords: ['hello', 'hi', 'hey', 'namaste', 'namaskar', 'नमस्ते', 'नमस्कार', 'हैलो', 'हाय'],
    answerKey: 'botGreetingsA',
  },
  {
    keywords: ['hour', 'open', 'close', 'timing', 'time', 'khula', 'samay', 'समय', 'खुल', 'बंद', 'घंट'],
    answerKey: 'faqHoursA',
  },
  {
    keywords: ['prescription', 'upload', 'image', 'photo', 'sample', 'parcha', 'पर्चा', 'फोटो', 'तस्वीर', 'अपलोड'],
    answerKey: 'botPrescriptionA',
  },
  {
    keywords: ['privacy', 'data', 'safe', 'personal', 'backend', 'गोपनीयता', 'निजी', 'डेटा', 'सुरक्षित'],
    answerKey: 'botPrivacyA',
  },
  {
    keywords: ['status', 'available', 'unavailable', 'tomorrow', 'response', 'स्थिति', 'उपलब्ध', 'जवाब', 'कल'],
    answerKey: 'faqStatusA',
  },
  {
    keywords: ['contact', 'call', 'phone', 'number', 'map', 'address', 'संपर्क', 'कॉल', 'फ़ोन', 'पता', 'नंबर'],
    answerKey: 'faqContactA',
  },
  {
    keywords: ['medicine', 'request', 'order', 'search', 'quantity', 'दवा', 'अनुरोध', 'खोज', 'मात्रा'],
    answerKey: 'faqMedicineA',
  },
];

export function matchFaqAnswer(input: string): TranslationKey {
  const text = input.trim().toLowerCase();
  if (!text) return 'botFallback';
  for (const rule of keywordRules) {
    if (rule.keywords.some((keyword) => text.includes(keyword.toLowerCase()))) {
      return rule.answerKey;
    }
  }
  return 'botFallback';
}
