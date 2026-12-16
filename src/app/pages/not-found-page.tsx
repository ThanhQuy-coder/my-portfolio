import { projects } from '@/features/projects';
import { useLocale } from '@/lib/i18n-context';
import { RouterLink } from '@/lib/router';

export interface NotFoundPageProps {
  pathname: string;
}

/**
 * Clean 404 fallback page for unrecognized routes.
 */
export function NotFoundPage({ pathname }: NotFoundPageProps) {
  const { locale } = useLocale();

  return (
    <section className="mx-auto max-w-3xl space-y-6 px-4 py-20 sm:px-8">
      <h1
        tabIndex={-1}
        className="text-[clamp(2rem,4.5vw,3.25rem)] font-bold tracking-tight text-[var(--text-primary)] focus:outline-none"
      >
        {locale === 'en' ? 'Page not found' : 'Không tìm thấy trang'}
      </h1>

      <p className="text-body max-w-[65ch] text-[var(--text-muted)]">
        {locale === 'en'
          ? `No portfolio route matches "${pathname}". Return to the overview or open one of the verified case studies below.`
          : `Không có đường dẫn nào khớp với "${pathname}". Quay về trang chủ hoặc mở trực tiếp một trong ba case study bên dưới.`}
      </p>

      <div className="pt-2">
        <RouterLink
          to="/"
          className="bp-focus-ring bp-transition-colors inline-flex items-center rounded-md bg-[var(--accent)] px-4 py-2 text-meta font-semibold text-[var(--accent-contrast)] hover:opacity-90"
        >
          {locale === 'en' ? 'Return to overview' : 'Về trang tổng quan'}
        </RouterLink>
      </div>

      <div className="border-t border-[var(--border-hairline)] pt-6">
        <h2 className="text-body font-semibold text-[var(--text-primary)]">
          {locale === 'en' ? 'Available case studies' : 'Các case study hiện có'}
        </h2>
        <ul className="mt-3 space-y-2 font-mono text-meta">
          {projects.map((project) => (
            <li key={project.slug}>
              <RouterLink
                to={`/projects/${project.slug}`}
                className="bp-focus-ring text-[var(--accent)] hover:underline"
              >
                /projects/{project.slug}
              </RouterLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
