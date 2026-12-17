import { PosterWordmark } from '@/components/ui';
import { projects } from '@/features/projects';
import { useLocale } from '@/lib/i18n-context';
import { RouterLink } from '@/lib/router';

export interface NotFoundPageProps {
  pathname: string;
}

/**
 * Poster-styled 404 fallback page for unrecognized routes.
 */
export function NotFoundPage({ pathname }: NotFoundPageProps) {
  const { locale } = useLocale();

  return (
    <section className="mx-auto max-w-4xl space-y-6 px-5 py-16 sm:px-10 sm:py-20">
      <PosterWordmark text="404" variant="code" className="text-left" />

      <h1
        tabIndex={-1}
        className="font-display text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[0.94] tracking-[-0.01em] text-[var(--text-primary)] uppercase focus:outline-none"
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
          className="bp-focus-ring bp-transition-transform inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-meta font-extrabold text-[var(--accent-contrast)] shadow-[0_14px_28px_-12px_var(--accent-glow)] hover:-translate-y-0.5"
        >
          <span>{locale === 'en' ? 'Return to overview' : 'Về trang tổng quan'}</span>
          <span aria-hidden="true">-&gt;</span>
        </RouterLink>
      </div>

      <div className="border-t border-[var(--border-hairline)] pt-6">
        <h2 className="text-body font-bold text-[var(--text-primary)]">
          {locale === 'en' ? 'Available case studies' : 'Các case study hiện có'}
        </h2>
        <ul className="mt-3 space-y-2 font-mono text-meta">
          {projects.map((project) => (
            <li key={project.slug}>
              <RouterLink
                to={`/projects/${project.slug}`}
                className="bp-focus-ring font-semibold text-[var(--accent)] hover:underline"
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
