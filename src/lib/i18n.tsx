import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  I18nContext,
  LOCALE_STORAGE_KEY,
  readStoredLocale,
  type Locale,
  type LocalizedList,
  type LocalizedText,
} from './i18n-context';

export type { I18nContextValue, Locale, LocalizedList, LocalizedText } from './i18n-context';

export interface I18nProviderProps {
  children: ReactNode;
  initialLocale?: Locale;
}

/**
 * Provides bilingual English/Vietnamese localization state and document lang synchronization.
 */
export function I18nProvider({ children, initialLocale }: I18nProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(() => initialLocale ?? readStoredLocale());

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Ignore storage write failures.
    }
  }, []);

  const t = useCallback((text: LocalizedText) => text[locale], [locale]);
  const tList = useCallback((list: LocalizedList) => list[locale], [locale]);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t,
      tList,
    }),
    [locale, setLocale, t, tList],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
