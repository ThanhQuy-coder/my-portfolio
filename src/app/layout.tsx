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
 * Persistent application shell with a slim borderless-to-surface header and archival poster footer.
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
      value: 'light',
      label: locale === 'en' ? 'Light' : 'Sáng',
      ariaLabel: locale === 'en' ? 'Use light theme' : 'Dùng giao diện sáng',
    },
    {
      value: 'dark',
      label: locale === 'en' ? 'Dark' : 'Tối',
      ariaLabel: locale === 'en' ? 'Use dark theme' : 'Dùng giao diện tối',
    },
  ];

  const roleLabel = locale === 'en' ? siteConfig.ownerRole : 'Kỹ sư Phần mềm Backend & Full-Stack';

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <a
        href="#main-content"
        className="bp-focus-ring sr-only fixed top-3 left-3 z-50 rounded-full bg-[var(--accent)] px-4 py-2 text-meta font-semibold text-[var(--accent-contrast)] focus:not-sr-only"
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
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:flex-nowrap sm:px-10 lg:px-14">
          <RouterLink
            to="/"
            className="bp-focus-ring bp-transition-colors text-[1.0625rem] font-extrabold tracking-tight text-[var(--text-primary)] hover:text-[var(--accent)]"
          >
            {siteConfig.ownerName}
          </RouterLink>

          <nav
            aria-label={locale === 'en' ? 'Primary navigation' : 'Điều hướng chính'}
            className="flex flex-wrap items-center gap-4 sm:flex-nowrap sm:gap-6"
          >
            <RouterLink
              to="/#systems"
              className="bp-focus-ring bp-transition-colors text-meta font-semibold text-[var(--text-muted)] hover:text-[var(--accent)]"
            >
              {locale === 'en' ? 'Work' : 'Dự án'}
            </RouterLink>

            <RouterLink
              to="/#about"
              className="bp-focus-ring bp-transition-colors text-meta font-semibold text-[var(--text-muted)] hover:text-[var(--accent)]"
            >
              {locale === 'en' ? 'About' : 'Giới thiệu'}
            </RouterLink>

            <RouterLink
              to="/#contact"
              className="bp-focus-ring bp-transition-colors text-meta font-semibold text-[var(--text-muted)] hover:text-[var(--accent)]"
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

      <footer className="border-t border-[var(--border-hairline)]">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-3 px-5 py-7 text-meta text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-14">
          <p>
            © 2026{' '}
            <span className="font-semibold text-[var(--text-primary)]">{siteConfig.ownerName}</span>{' '}
            · {roleLabel}
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="bp-focus-ring bp-transition-colors font-semibold text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)]"
            >
              GitHub
            </a>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="bp-focus-ring bp-transition-colors underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)]"
            >
              {siteConfig.contactEmail}
            </a>
            <span>MIT License</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
