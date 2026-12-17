import { useLocale } from '@/lib/i18n-context';
import { RouterLink } from '@/lib/router';
import { cn } from '@/lib/utils';
import type { ProjectCaseStudy, ProjectSlug } from '../types';

export interface ProjectBandProps {
  project: ProjectCaseStudy;
  index?: number;
}

interface CardVisual {
  indexLabel: string;
  watermark: string;
  glowClass: string;
  dotClass: string;
  tiltClass: string;
  primaryStack: string;
}

const CARD_VISUALS: Record<ProjectSlug, CardVisual> = {
  repairshop: {
    indexLabel: '01',
    watermark: 'RS',
    glowClass: 'poster-glow-green',
    dotClass: 'bg-[#4ade80]',
    tiltClass: 'lg:-rotate-[1.2deg]',
    primaryStack: '.NET 10 · PostgreSQL · FastAPI',
  },
  sap: {
    indexLabel: '02',
    watermark: 'SA',
    glowClass: 'poster-glow-teal',
    dotClass: 'bg-[#2dd4bf]',
    tiltClass: 'md:mt-10 lg:mt-14 lg:rotate-[1deg]',
    primaryStack: 'Python · PySide6 · Argon2id',
  },
  'ppe-landing-page': {
    indexLabel: '03',
    watermark: 'PP',
    glowClass: 'poster-glow-amber',
    dotClass: 'bg-[#facc15]',
    tiltClass: 'lg:-rotate-[0.8deg]',
    primaryStack: 'Blazor WASM · .NET 10 · Edge',
  },
};

/**
 * Staggered tilted dark poster card for a verified Case Study in Selected Work.
 */
export function ProjectBand({ project, index }: ProjectBandProps) {
  const { locale, t, tList } = useLocale();
  const visual = CARD_VISUALS[project.slug];
  const displayIndex = index !== undefined ? String(index + 1).padStart(2, '0') : visual.indexLabel;
  const leadHighlight = tList(project.highlights)[0];

  return (
    <article
      className={cn(
        'poster-card group flex min-h-[430px] flex-col justify-between overflow-hidden rounded-[18px] border border-[var(--poster-card-border)] p-6 text-[var(--poster-card-ink)] shadow-[0_24px_48px_-20px_rgba(0,0,0,0.45)] sm:min-h-[470px] sm:p-7 lg:hover:-translate-y-2 lg:hover:rotate-0',
        visual.glowClass,
        visual.tiltClass,
      )}
    >
      {/* Top index and category */}
      <div className="relative z-10 flex items-baseline justify-between gap-3">
        <span className="font-display tabular-nums text-[1.45rem] leading-none text-white/60">
          {displayIndex}
        </span>
        <span className="text-right text-[0.8125rem] font-medium text-white/75">
          {t(project.category)}
        </span>
      </div>

      {/* Giant faint 2-letter poster watermark */}
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute -right-2 -bottom-5 text-[11.5rem] leading-[0.8] text-white/[0.06] select-none"
      >
        {visual.watermark}
      </span>

      {/* Bottom editorial copy and actions */}
      <div className="relative z-10 mt-10 space-y-3.5">
        <div className="space-y-2">
          <h3 className="font-display text-[clamp(2rem,2.7vw,2.65rem)] leading-[0.94] tracking-[-0.01em] text-white uppercase">
            {project.title}
          </h3>
          <p className="text-[0.8125rem] font-medium text-[var(--poster-card-accent)]">
            {t(project.role)}
          </p>
        </div>

        <p className="text-[0.9375rem] leading-relaxed text-white/80">{t(project.summary)}</p>

        {leadHighlight ? (
          <p className="border-l-2 border-[var(--poster-card-accent)]/60 pl-3 text-[0.8125rem] leading-snug text-white/70">
            {leadHighlight}
          </p>
        ) : null}

        <div className="flex items-center gap-2 pt-1 text-[0.8125rem] font-semibold text-white/90">
          <span aria-hidden="true" className={cn('h-2.5 w-2.5 rounded-full', visual.dotClass)} />
          <span>{visual.primaryStack}</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-3.5">
          <RouterLink
            to={`/projects/${project.slug}`}
            className="bp-focus-ring bp-transition-colors inline-flex items-center gap-1.5 rounded-full bg-[var(--poster-card-accent)] px-4 py-1.5 text-[0.8125rem] font-bold text-[#071a0e] hover:opacity-90"
          >
            <span>{locale === 'en' ? 'Open case study' : 'Đọc case study'}</span>
            <span aria-hidden="true">-&gt;</span>
          </RouterLink>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="bp-focus-ring bp-transition-colors text-[0.8125rem] font-semibold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white"
          >
            {locale === 'en' ? 'GitHub repo' : 'Mã nguồn'}
          </a>
        </div>
      </div>
    </article>
  );
}
