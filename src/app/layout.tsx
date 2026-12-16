import { useEffect, useState, type ReactNode } from 'react';
import { SegmentedControl } from '@/components/ui';
import { siteConfig } from '@/config/site';
import { useLocale, type Locale } from '@/lib/i18n-context';
import { RouterLink } from '@/lib/router';
import { useTheme, type Theme } from '@/lib/theme-context';
import { cn } from '@/lib/utils';

export interface AppLayoutProps {
  children: ReactNode;
}

const LOCALE_OPTIONS: readonly { value: Locale; label: string; ariaLabel: string }[] = [
  { value: 'en', label: 'EN', ariaLabel: 'Switch language to English' },
  { value: 'vi', label: 'VI', ariaLabel: 'Chuyển ngôn ngữ sang Tiếng Việt' },
];

/**
 * Persistent application shell with a borderless-to-surface header and minimal footer.
 */
export function AppLayout({ children }: AppLayoutProps) {
  const { locale, setLocale } = useLocale();
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const themeOptions: readonly { value: Theme; label: string; ariaLabel: string }[] = [
    {
      value: 'dark',
      label: locale === 'en' ? 'Dark' : 'Tối',
      ariaLabel: locale === 'en' ? 'Use dark theme' : 'Dùng giao diện tối',
    },
    {
      value: 'light',
      label: locale === 'en' ? 'Light' : 'Sáng',
      ariaLabel: locale === 'en' ? 'Use light theme' : 'Dùng giao diện sáng',
    },
  ];

  const roleLabel = locale === 'en' ? siteConfig.ownerRole : 'Kỹ sư Phần mềm Backend & Full-Stack';

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="bp-focus-ring sr-only fixed top-3 left-3 z-50 rounded-md bg-[var(--accent)] px-3 py-2 text-meta font-semibold text-[var(--accent-contrast)] focus:not-sr-only"
      >
        {locale === 'en' ? 'Skip to content' : 'Chuyển tới nội dung chính'}
      </a>

      <header
        className={cn(
          'bp-transition-colors sticky top-0 z-40 border-b',
          scrolled
            ? 'border-[var(--border-hairline)] bg-[var(--bg-header-scrolled)] backdrop-blur-md'
            : 'border-transparent bg-transparent',
        )}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:flex-nowrap sm:px-8">
          <RouterLink
            to="/"
            className="bp-focus-ring bp-transition-colors text-[1.125rem] font-semibold tracking-tight text-[var(--text-primary)] hover:text-[var(--accent)]"
          >
            {siteConfig.ownerName}
          </RouterLink>

          <nav
            aria-label={locale === 'en' ? 'Primary navigation' : 'Điều hướng chính'}
            className="flex flex-wrap items-center gap-4 sm:flex-nowrap sm:gap-6"
          >
            <RouterLink
              to="/#systems"
              className="bp-focus-ring bp-transition-colors text-meta font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              {locale === 'en' ? 'Systems' : 'Hệ thống'}
            </RouterLink>

            <RouterLink
              to="/#contact"
              className="bp-focus-ring bp-transition-colors text-meta font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              {locale === 'en' ? 'Contact' : 'Liên hệ'}
            </RouterLink>

            <div className="flex items-center gap-2">
              <SegmentedControl
                label={locale === 'en' ? 'Language' : 'Ngôn ngữ'}
                value={locale}
                options={LOCALE_OPTIONS}
                onChange={setLocale}
              />
              <SegmentedControl
                label={locale === 'en' ? 'Color theme' : 'Giao diện màu'}
                value={theme}
                options={themeOptions}
                onChange={setTheme}
              />
            </div>
          </nav>
        </div>
      </header>

      <main id="main-content">{children}</main>

      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="space-y-1">
            <p className="text-body font-semibold text-[var(--text-primary)]">
              {siteConfig.ownerName}
            </p>
            <p className="text-meta font-mono text-[var(--text-muted)]">{roleLabel}</p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-meta font-mono">
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="bp-focus-ring bp-transition-colors text-[var(--text-muted)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--text-primary)]"
            >
              GitHub
            </a>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="bp-focus-ring bp-transition-colors text-[var(--text-muted)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--text-primary)]"
            >
              {siteConfig.contactEmail}
            </a>
            <span className="text-[var(--text-muted)]">MIT License</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
