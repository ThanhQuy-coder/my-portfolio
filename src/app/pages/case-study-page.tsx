import { SectionHeading } from '@/components/ui';
import { ArchitectureDiagram, projects, type ProjectCaseStudy } from '@/features/projects';
import { useLocale } from '@/lib/i18n-context';
import { RouterLink } from '@/lib/router';

export interface CaseStudyPageProps {
  project: ProjectCaseStudy;
}

/**
 * Full-page technical case study monograph styled in Green Archival Poster Editorial.
 */
export function CaseStudyPage({ project }: CaseStudyPageProps) {
  const { locale, t, tList } = useLocale();
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const previousProject = currentIndex > 0 ? projects[currentIndex - 1] : undefined;
  const nextProject =
    currentIndex >= 0 && currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : undefined;

  return (
    <article className="mx-auto max-w-[1160px] px-5 py-10 sm:px-10 sm:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
        <RouterLink
          to="/#systems"
          className="bp-focus-ring bp-transition-colors inline-flex items-center gap-2 font-semibold text-meta text-[var(--text-muted)] hover:text-[var(--accent)]"
        >
          <span aria-hidden="true">&lt;-</span>
          <span>{locale === 'en' ? 'All case studies' : 'Tất cả case study'}</span>
        </RouterLink>

        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="bp-focus-ring bp-transition-transform inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-meta font-bold text-[var(--accent-contrast)] shadow-[0_12px_24px_-12px_var(--accent-glow)] hover:-translate-y-0.5"
        >
          <span>{locale === 'en' ? 'View GitHub repository' : 'Xem mã nguồn GitHub'}</span>
          <span aria-hidden="true">-&gt;</span>
        </a>
      </div>

      {/* Title & Metadata Header */}
      <header className="space-y-4 py-10 sm:py-12">
        <h1
          tabIndex={-1}
          className="font-display text-[clamp(2.85rem,7.5vw,5.75rem)] leading-[0.94] tracking-[-0.01em] text-[var(--text-primary)] uppercase focus:outline-none"
        >
          {project.title}
        </h1>

        <p className="text-meta font-bold tracking-[0.02em] text-[var(--accent)] uppercase">
          {t(project.category)} · {t(project.role)}
        </p>

        <p className="max-w-[65ch] text-[1.0625rem] leading-relaxed font-medium text-[var(--text-primary)]">
          {t(project.summary)}
        </p>
        <p className="text-body max-w-[65ch] text-[var(--text-muted)]">{t(project.context)}</p>
      </header>

      {/* Interactive Verified Architecture Diagram */}
      <section aria-labelledby="architecture-diagram-heading" className="space-y-5 pb-12">
        <SectionHeading id="architecture-diagram-heading">
          {locale === 'en' ? 'Architecture & System Boundaries' : 'Kiến trúc & Ranh giới Hệ thống'}
        </SectionHeading>
        <p className="text-body max-w-[65ch] text-[var(--text-muted)]">
          {t(project.architectureSummary)}
        </p>
        <ArchitectureDiagram diagram={project.diagram} />
      </section>

      {/* Verified Metrics (rendered strictly when verified data/gates exist) */}
      {project.metrics.length > 0 ? (
        <section
          aria-labelledby="metrics-heading"
          className="space-y-6 border-t border-[var(--border-hairline)] py-12"
        >
          <SectionHeading id="metrics-heading">
            {locale === 'en'
              ? 'Verified Scope & Configured Gates'
              : 'Quy mô Dữ liệu & Ngưỡng Cấu hình'}
          </SectionHeading>

          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.id}
                className="poster-card poster-glow-green overflow-hidden rounded-[18px] border border-[var(--poster-card-border)] p-6 text-[var(--poster-card-ink)] shadow-[0_18px_36px_-18px_rgba(0,0,0,0.4)]"
              >
                <dt className="relative z-10 text-meta font-semibold text-white/80">
                  {t(metric.label)}
                </dt>
                <dd className="font-display tabular-nums relative z-10 mt-3 text-[clamp(2.25rem,3.6vw,3rem)] leading-none text-[var(--poster-card-accent)]">
                  {metric.value}
                </dd>
                <dd className="relative z-10 mt-3 font-mono text-meta text-[var(--poster-card-muted)]">
                  {t(metric.source)}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      {/* Problem & Solution */}
      <section
        aria-labelledby="problem-solution-heading"
        className="grid gap-10 border-t border-[var(--border-hairline)] py-12 md:grid-cols-2"
      >
        <div className="space-y-3">
          <SectionHeading id="problem-solution-heading">
            {locale === 'en' ? 'Engineering Problem' : 'Bài toán Kỹ thuật'}
          </SectionHeading>
          <p className="text-body max-w-[65ch] text-[var(--text-muted)]">{t(project.problem)}</p>
        </div>

        <div className="space-y-3">
          <SectionHeading>
            {locale === 'en' ? 'Implemented Solution' : 'Giải pháp Thực thi'}
          </SectionHeading>
          <p className="text-body max-w-[65ch] text-[var(--text-muted)]">{t(project.solution)}</p>
        </div>
      </section>

      {/* Core Workflow / Pipeline */}
      <section
        aria-labelledby="workflow-heading"
        className="space-y-4 border-t border-[var(--border-hairline)] py-12"
      >
        <SectionHeading id="workflow-heading">{t(project.workflowTitle)}</SectionHeading>
        <ol className="list-decimal space-y-2.5 pl-5 text-body text-[var(--text-muted)]">
          {tList(project.workflowSteps).map((step) => (
            <li key={step} className="max-w-[65ch]">
              {step}
            </li>
          ))}
        </ol>
      </section>

      {/* Key Decisions & Trade-offs */}
      <section
        aria-labelledby="decisions-heading"
        className="space-y-6 border-t border-[var(--border-hairline)] py-12"
      >
        <SectionHeading id="decisions-heading">
          {locale === 'en'
            ? 'Key Technical Decisions & Trade-offs'
            : 'Quyết định Kỹ thuật & Đánh đổi'}
        </SectionHeading>

        <div className="divide-y divide-[var(--border-hairline)] rounded-[18px] border border-[var(--border-strong)] bg-[var(--bg-surface)]/75">
          {project.keyDecisions.map((item) => (
            <div key={item.id} className="min-w-0 space-y-3 p-5 sm:p-6">
              <h3 className="text-[1.0625rem] font-bold text-[var(--text-primary)]">
                {t(item.title)}
              </h3>
              <dl className="grid gap-4 text-body md:grid-cols-3">
                <div className="min-w-0">
                  <dt className="text-meta font-bold text-[var(--accent)] uppercase">
                    {locale === 'en' ? 'Decision' : 'Quyết định'}
                  </dt>
                  <dd className="mt-1 break-words text-[var(--text-primary)]">
                    {t(item.decision)}
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-meta font-bold text-[var(--accent)] uppercase">
                    {locale === 'en' ? 'Rationale' : 'Lý do'}
                  </dt>
                  <dd className="mt-1 break-words text-[var(--text-muted)]">{t(item.rationale)}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-meta font-bold text-[var(--accent-boundary)] uppercase">
                    {locale === 'en' ? 'Trade-off' : 'Đánh đổi'}
                  </dt>
                  <dd className="mt-1 break-words text-[var(--text-muted)]">{t(item.tradeOff)}</dd>
                </div>
              </dl>
              <p className="pt-1 font-mono text-meta break-words text-[var(--text-muted)] [overflow-wrap:anywhere]">
                {locale === 'en' ? 'Evidence: ' : 'Bằng chứng: '}
                <span className="text-[var(--text-primary)]">{item.evidence}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack & Testing Scope */}
      <section
        aria-labelledby="stack-testing-heading"
        className="grid gap-10 border-t border-[var(--border-hairline)] py-12 lg:grid-cols-[1.2fr_1fr]"
      >
        <div className="min-w-0 space-y-5">
          <SectionHeading id="stack-testing-heading">
            {locale === 'en' ? 'Verified Tech Stack' : 'Công nghệ đã Xác minh'}
          </SectionHeading>
          <dl className="space-y-4">
            {project.techStack.map((group) => (
              <div
                key={group.group.en}
                className="min-w-0 border-b border-[var(--border-hairline)] pb-3 last:border-b-0"
              >
                <dt className="text-meta font-bold text-[var(--accent)] uppercase">
                  {t(group.group)}
                </dt>
                <dd className="mt-1 font-mono text-body break-words text-[var(--text-primary)]">
                  {group.items.join(' · ')}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="min-w-0 space-y-4">
          <SectionHeading>
            {locale === 'en' ? 'Testing & Verification Scope' : 'Phạm vi Kiểm thử & Xác minh'}
          </SectionHeading>
          <p className="text-body max-w-[65ch] break-words text-[var(--text-muted)]">
            {t(project.testingScope)}
          </p>
        </div>
      </section>

      {/* Previous / Next Case Study Navigation */}
      <nav
        aria-label={locale === 'en' ? 'Case study navigation' : 'Chuyển giữa các case study'}
        className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-8"
      >
        {previousProject ? (
          <RouterLink
            to={`/projects/${previousProject.slug}`}
            className="bp-focus-ring bp-transition-colors font-semibold text-meta text-[var(--text-muted)] hover:text-[var(--accent)]"
          >
            &lt;- {previousProject.title}
          </RouterLink>
        ) : (
          <span />
        )}

        {nextProject ? (
          <RouterLink
            to={`/projects/${nextProject.slug}`}
            className="bp-focus-ring bp-transition-colors font-semibold text-meta text-[var(--text-muted)] hover:text-[var(--accent)]"
          >
            {nextProject.title} -&gt;
          </RouterLink>
        ) : null}
      </nav>
    </article>
  );
}
