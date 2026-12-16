import { useLocale } from '@/lib/i18n-context';
import { RouterLink } from '@/lib/router';
import type { ProjectCaseStudy, ProjectSlug } from '../types';

export interface ProjectBandProps {
  project: ProjectCaseStudy;
}

function BoundaryMiniature({ slug }: { slug: ProjectSlug }) {
  if (slug === 'repairshop') {
    return (
      <svg viewBox="0 0 360 190" className="h-auto w-full" aria-hidden="true">
        <rect
          x="12"
          y="22"
          width="146"
          height="146"
          rx="8"
          fill="var(--bg-page)"
          stroke="var(--border-strong)"
        />
        <text
          x="26"
          y="50"
          fill="var(--text-primary)"
          fontSize="13.5"
          fontWeight="600"
          fontFamily="IBM Plex Sans, sans-serif"
        >
          .NET 10 API
        </text>
        <text
          x="26"
          y="74"
          fill="var(--accent)"
          fontSize="11.5"
          fontFamily="JetBrains Mono, monospace"
        >
          PostgreSQL + EF
        </text>
        <text
          x="26"
          y="96"
          fill="var(--text-muted)"
          fontSize="11.5"
          fontFamily="JetBrains Mono, monospace"
        >
          11-state ticket
        </text>
        <text
          x="26"
          y="148"
          fill="var(--text-muted)"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          Price Authority
        </text>

        <line
          x1="158"
          y1="95"
          x2="206"
          y2="95"
          stroke="var(--accent-boundary)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        <rect
          x="206"
          y="22"
          width="142"
          height="146"
          rx="8"
          fill="var(--bg-page)"
          stroke="var(--accent-boundary)"
          strokeDasharray="4 3"
        />
        <text
          x="220"
          y="50"
          fill="var(--text-primary)"
          fontSize="13.5"
          fontWeight="600"
          fontFamily="IBM Plex Sans, sans-serif"
        >
          FastAPI AI
        </text>
        <text
          x="220"
          y="74"
          fill="var(--accent-boundary)"
          fontSize="11.5"
          fontFamily="JetBrains Mono, monospace"
        >
          No direct SQL
        </text>
        <text
          x="220"
          y="96"
          fill="var(--text-muted)"
          fontSize="11.5"
          fontFamily="JetBrains Mono, monospace"
        >
          Local Ollama
        </text>
        <text
          x="220"
          y="148"
          fill="var(--text-muted)"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          Draft Confirm
        </text>
      </svg>
    );
  }

  if (slug === 'sap') {
    return (
      <svg viewBox="0 0 360 190" className="h-auto w-full" aria-hidden="true">
        <rect
          x="12"
          y="18"
          width="336"
          height="52"
          rx="8"
          fill="var(--bg-page)"
          stroke="var(--accent)"
        />
        <text
          x="28"
          y="49"
          fill="var(--text-primary)"
          fontSize="13"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          Argon2id -&gt; KEK -&gt; 256-bit DEK
        </text>

        <line
          x1="180"
          y1="70"
          x2="180"
          y2="92"
          stroke="var(--accent-boundary)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        <rect
          x="12"
          y="92"
          width="336"
          height="80"
          rx="8"
          fill="var(--bg-page)"
          stroke="var(--accent-boundary)"
          strokeDasharray="4 3"
        />
        <text
          x="28"
          y="122"
          fill="var(--text-primary)"
          fontSize="13"
          fontWeight="600"
          fontFamily="IBM Plex Sans, sans-serif"
        >
          Blind SQLite (.vault) + Win32 Guards
        </text>
        <text
          x="28"
          y="148"
          fill="var(--accent-boundary)"
          fontSize="11.5"
          fontFamily="JetBrains Mono, monospace"
        >
          encrypted_blob | DPAPI | AST isolation
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 190" className="h-auto w-full" aria-hidden="true">
      <rect
        x="12"
        y="18"
        width="336"
        height="52"
        rx="8"
        fill="var(--bg-page)"
        stroke="var(--accent)"
      />
      <text
        x="28"
        y="49"
        fill="var(--text-primary)"
        fontSize="13"
        fontWeight="600"
        fontFamily="JetBrains Mono, monospace"
      >
        Cloudflare Pages (_headers)
      </text>

      <line x1="180" y1="70" x2="180" y2="92" stroke="var(--border-strong)" strokeWidth="2" />

      <rect
        x="12"
        y="92"
        width="336"
        height="80"
        rx="8"
        fill="var(--bg-page)"
        stroke="var(--border-strong)"
      />
      <text
        x="28"
        y="122"
        fill="var(--text-primary)"
        fontSize="13"
        fontWeight="600"
        fontFamily="IBM Plex Sans, sans-serif"
      >
        Blazor WASM (.NET 10) + Two-Tier JSON
      </text>
      <text
        x="28"
        y="148"
        fill="var(--accent)"
        fontSize="11.5"
        fontFamily="JetBrains Mono, monospace"
      >
        18 categories | 219 items | zero backend
      </text>
    </svg>
  );
}

/**
 * Editorial showcase band for a verified Case Study on the portfolio overview page.
 */
export function ProjectBand({ project }: ProjectBandProps) {
  const { locale, t, tList } = useLocale();
  const stackLine = project.techStack
    .flatMap((group) => group.items)
    .slice(0, 6)
    .join(' · ');

  return (
    <article className="grid gap-8 border-t border-[var(--border-hairline)] py-10 lg:grid-cols-[1.35fr_0.95fr] lg:items-start">
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-section font-semibold text-[var(--text-primary)]">{project.title}</h3>
          <span className="font-mono text-meta text-[var(--accent)]">{t(project.category)}</span>
        </div>

        <p className="text-meta font-mono text-[var(--text-muted)]">{t(project.role)}</p>

        <p className="text-body max-w-[65ch] text-[var(--text-primary)]">{t(project.summary)}</p>

        <ul className="list-disc space-y-1.5 pl-5 text-body text-[var(--text-muted)]">
          {tList(project.highlights).map((item) => (
            <li key={item} className="max-w-[65ch]">
              {item}
            </li>
          ))}
        </ul>

        <p className="pt-1 font-mono text-meta text-[var(--text-muted)]">{stackLine}</p>

        <div className="flex flex-wrap items-center gap-5 pt-2">
          <RouterLink
            to={`/projects/${project.slug}`}
            className="bp-focus-ring bp-transition-colors inline-flex items-center gap-2 rounded-md border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-2 text-meta font-medium text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)]"
          >
            <span>{locale === 'en' ? 'Open case study' : 'Đọc case study'}</span>
            <span aria-hidden="true">-&gt;</span>
          </RouterLink>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="bp-focus-ring bp-transition-colors text-meta font-mono text-[var(--text-muted)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--text-primary)]"
          >
            {locale === 'en' ? 'Source repository' : 'Mã nguồn GitHub'}
          </a>
        </div>
      </div>

      <div className="rounded-[var(--radius-lg)] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
        <BoundaryMiniature slug={project.slug} />
      </div>
    </article>
  );
}
