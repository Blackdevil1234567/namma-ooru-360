import en from './en.json';
import ta from './ta.json';

export type SupportedLanguage = 'en' | 'ta';

export const translations = {
  en,
  ta,
};

/**
 * Access nested translation string safely by dot notation e.g. 'home.greeting'
 */
export function getTranslation(key: string, lang: SupportedLanguage = 'en'): string {
  const dict = translations[lang] || translations.en;
  const parts = key.split('.');
  let current: any = dict;

  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = current[part];
    } else {
      // Fallback to English if key missing in Tamil
      let fallback: any = translations.en;
      for (const p of parts) {
        if (fallback && typeof fallback === 'object' && p in fallback) {
          fallback = fallback[p];
        } else {
          return key;
        }
      }
      return typeof fallback === 'string' ? fallback : key;
    }
  }

  return typeof current === 'string' ? current : key;
}

export { en, ta };
