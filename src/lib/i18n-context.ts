import { createContext, useContext } from 'react';

export type Locale = 'en' | 'vi';

export type LocalizedText = Record<Locale, string>;

export type LocalizedList = Record<Locale, readonly string[]>;

export interface I18nContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: (text: LocalizedText) => string;
  tList: (list: LocalizedList) => readonly string[];
}

export const LOCALE_STORAGE_KEY = 'devportfolio.locale';

export const I18nContext = createContext<I18nContextValue | null>(null);

export function readStoredLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'vi' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browser contexts.
  }

  return 'en';
}

export function useLocale(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useLocale must be used inside I18nProvider.');
  }
  return ctx;
}
