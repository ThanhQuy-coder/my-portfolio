import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { resolveInitialTheme, THEME_STORAGE_KEY, ThemeContext, type Theme } from './theme-context';

export type { Theme, ThemeContextValue } from './theme-context';

export interface ThemeProviderProps {
  children: ReactNode;
  initialTheme?: Theme;
}

/**
 * Manages dark/light theme preference while respecting system color-scheme defaults.
 */
export function ThemeProvider({ children, initialTheme }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(() => initialTheme ?? resolveInitialTheme());

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage write failures.
    }
  }, []);

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
