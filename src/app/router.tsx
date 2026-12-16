import { useEffect } from 'react';
import { siteConfig } from '@/config/site';
import { getProjectBySlug } from '@/features/projects';
import { useLocale } from '@/lib/i18n-context';
import { useRouter } from '@/lib/router-context';
import { CaseStudyPage } from './pages/case-study-page';
import { HomePage } from './pages/home-page';
import { NotFoundPage } from './pages/not-found-page';

/**
 * Matches browser pathname to overview, project case study detail routes, or 404 fallback.
 */
export function AppRouter() {
  const { pathname } = useRouter();
  const { locale } = useLocale();

  const projectPrefix = '/projects/';
  const matchedSlug = pathname.startsWith(projectPrefix)
    ? pathname.slice(projectPrefix.length)
    : null;
  const matchedProject =
    matchedSlug && !matchedSlug.includes('/') ? getProjectBySlug(matchedSlug) : undefined;

  useEffect(() => {
    if (pathname === '/') {
      document.title = `${siteConfig.ownerName} | ${siteConfig.siteName}`;
      return;
    }
    if (matchedProject) {
      document.title = `${matchedProject.title} | ${siteConfig.ownerName}`;
      return;
    }
    document.title =
      locale === 'en'
        ? `Page not found | ${siteConfig.ownerName}`
        : `Không tìm thấy trang | ${siteConfig.ownerName}`;
  }, [locale, matchedProject, pathname]);

  if (pathname === '/') {
    return <HomePage />;
  }

  if (matchedProject) {
    return <CaseStudyPage project={matchedProject} />;
  }

  return <NotFoundPage pathname={pathname} />;
}
