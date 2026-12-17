import { MarqueeBand, PolaroidFrame, PosterWordmark } from '@/components/ui';
import { siteConfig } from '@/config/site';
import { ProjectBand, projects, SystemTopologyStage } from '@/features/projects';
import { useLocale } from '@/lib/i18n-context';
import { RouterLink } from '@/lib/router';

interface EngineeringArea {
  id: string;
  title: { en: string; vi: string };
  summary: { en: string; vi: string };
  sourceRepo: string;
  slug: 'repairshop' | 'sap' | 'ppe-landing-page';
}

const CORE_HERO_SKILLS: readonly string[] = [
  '.NET 10 / C#',
  'PostgreSQL',
  'Python / FastAPI',
  'React & TypeScript',
];

const ABOUT_PILLS: readonly string[] = [
  '.NET 10',
  'C#',
  'PostgreSQL',
  'Python',
  'FastAPI',
  'PySide6',
  'React 19',
  'TypeScript',
  'Blazor WASM',
];

const MARQUEE_ITEMS = {
  en: [
    '3 VERIFIED SYSTEMS',
    '.NET 10 & C#',
    'CLEAN ARCHITECTURE',
    'POSTGRESQL',
    'FASTAPI AI ISOLATION',
    'PYSIDE6 CRYPTO',
    'BLAZOR WASM',
    'LOCAL-FIRST SECURITY',
  ],
  vi: [
    '3 HỆ THỐNG ĐÃ XÁC MINH',
    '.NET 10 & C#',
    'CLEAN ARCHITECTURE',
    'POSTGRESQL',
    'AI FASTAPI CÔ LẬP',
    'PYSIDE6 MẬT MÃ',
    'BLAZOR WASM',
    'BẢO MẬT CỤC BỘ',
  ],
} as const;

const ENGINEERING_AREAS: readonly EngineeringArea[] = [
  {
    id: 'backend-domain',
    title: {
      en: 'Backend & Domain Architecture',
      vi: 'Kiến trúc Backend & Nghiệp vụ',
    },
    summary: {
      en: 'Clean Architecture on .NET 10, CQRS/MediatR, 11-state ticket invariants, custom JWT/BCrypt RBAC, and PostgreSQL advisory locks.',
      vi: 'Clean Architecture trên .NET 10, CQRS/MediatR, máy trạng thái 11 bước, phân quyền JWT/BCrypt tự xây và khóa tư vấn PostgreSQL.',
    },
    sourceRepo: 'RepairShop',
    slug: 'repairshop',
  },
  {
    id: 'local-crypto',
    title: {
      en: 'Data Security & Local-First Systems',
      vi: 'Bảo mật Dữ liệu & Hệ thống Cục bộ',
    },
    summary: {
      en: 'Argon2id + AES-256-GCM/ChaCha20-Poly1305 envelope encryption, SQLite Blind Storage (encrypted_blob), Win32 DPAPI, and RAM buffer wiping.',
      vi: 'Mã hóa phong bì Argon2id + AES-256-GCM/ChaCha20-Poly1305, SQLite Blind Storage (encrypted_blob), Win32 DPAPI và xóa vùng đệm RAM.',
    },
    sourceRepo: 'SAP',
    slug: 'sap',
  },
  {
    id: 'guarded-ai',
    title: {
      en: 'Guarded AI Integration',
      vi: 'Tích hợp AI Có Kiểm soát',
    },
    summary: {
      en: 'DB-isolated FastAPI service with X-Internal-Api-Key auth, deterministic pricing agents, backend price overrides, and user-confirmed drafts.',
      vi: 'Dịch vụ FastAPI tách khỏi DB xác thực qua X-Internal-Api-Key, tác tử định giá tất định, backend ghi đè giá và xác nhận bản nháp.',
    },
    sourceRepo: 'RepairShop',
    slug: 'repairshop',
  },
  {
    id: 'static-edge',
    title: {
      en: 'Static Frontend & Edge Delivery',
      vi: 'Frontend Tĩnh & Phân phối Edge',
    },
    summary: {
      en: 'Blazor WebAssembly Standalone (.NET 10) serving two-tier JSON catalogs with URL query sync and Cloudflare Pages cache headers.',
      vi: 'Blazor WebAssembly Standalone (.NET 10) phục vụ danh mục JSON hai tầng kèm đồng bộ query string và cache phân tầng Cloudflare Pages.',
    },
    sourceRepo: 'PPE.LandingPage',
    slug: 'ppe-landing-page',
  },
];

/**
 * Portfolio overview page built in the Green Archival Poster Editorial aesthetic.
 */
export function HomePage() {
  const { locale, t } = useLocale();
  const roleLabel = locale === 'en' ? siteConfig.ownerRole : 'Kỹ sư Phần mềm Backend & Full-Stack';

  return (
    <div className="overflow-x-clip">
      {/* Section 1: Poster Hero */}
      <section className="relative mx-auto flex min-h-[calc(100svh-4.25rem)] max-w-[1380px] flex-col justify-between px-5 pt-2 pb-12 sm:px-10 sm:pt-4 sm:pb-14 lg:px-14">
        <div className="poster-enter">
          <PosterWordmark text="PORTFOLIO" variant="hero" />
        </div>

        <PolaroidFrame
          src={siteConfig.avatarUrl}
          alt={
            locale === 'en'
              ? `${siteConfig.ownerName} portrait`
              : `Ảnh đại diện của ${siteConfig.ownerName}`
          }
          initials="TQ"
          tilt="left"
          className="poster-enter relative z-10 mx-auto -mt-3 w-[min(60vw,225px)] sm:-mt-14 sm:w-[min(32vw,295px)] lg:-mt-24 lg:w-[clamp(245px,20.5vw,315px)]"
        />

        <div className="poster-enter relative z-20 mt-6 flex flex-col gap-7 lg:-mt-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-1">
            <p className="text-[clamp(1rem,1.45vw,1.35rem)] font-semibold text-[var(--text-primary)]">
              {locale === 'en' ? "Hello, I'm" : 'Xin chào, mình là'}
            </p>
            <h1
              tabIndex={-1}
              className="font-display text-[clamp(3.75rem,10.5vw,9.25rem)] leading-[0.86] tracking-[-0.01em] text-[var(--accent)] uppercase focus:outline-none"
            >
              {siteConfig.ownerName}
            </h1>
          </div>

          <div className="space-y-3 lg:max-w-xs lg:pb-1.5">
            <p className="text-[clamp(1.15rem,2vw,1.9rem)] leading-[1.08] font-extrabold tracking-[-0.015em] text-[var(--accent)] uppercase">
              {locale === 'en' ? 'Backend & Full-Stack Engineer' : 'Kỹ sư Backend & Full-Stack'}
            </p>
            <ul className="space-y-1.5 text-[clamp(0.9375rem,1.1vw,1.0625rem)] text-[var(--text-muted)]">
              {CORE_HERO_SKILLS.map((skill) => (
                <li key={skill} className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="text-[var(--text-primary)]">
                    ✦
                  </span>
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: Green Marquee Band */}
      <MarqueeBand
        items={MARQUEE_ITEMS[locale]}
        ariaLabel={
          locale === 'en'
            ? 'Core stack and verified system highlights'
            : 'Công nghệ chính và dấu ấn hệ thống'
        }
      />

      {/* Section 3: Selected Work + Interactive System Topology */}
      <section
        id="systems"
        aria-labelledby="systems-heading"
        className="relative mx-auto max-w-[1380px] px-5 py-20 sm:px-10 sm:py-28 lg:px-14"
      >
        <PosterWordmark
          text="PORTFOLIO"
          variant="ghost"
          className="pointer-events-none absolute inset-x-0 top-10 z-0 px-5 sm:px-10 lg:px-14"
        />

        <div className="relative z-10 mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between sm:mb-16">
          <h2
            id="systems-heading"
            className="font-display text-[clamp(3rem,6.8vw,6.25rem)] leading-[0.9] tracking-[-0.01em] text-[var(--text-primary)] uppercase"
          >
            {locale === 'en' ? (
              <>
                Selected <span className="text-[var(--accent)]">Work</span>
              </>
            ) : (
              <>
                Dự án <span className="text-[var(--accent)]">Tiêu biểu</span>
              </>
            )}
          </h2>

          <p className="max-w-sm text-[0.95rem] leading-relaxed text-[var(--text-muted)]">
            {locale === 'en'
              ? 'Every claim, module boundary, and technical decision traces directly to the three source repositories.'
              : 'Mọi mô tả, ranh giới module và quyết định kỹ thuật đều đối chiếu trực tiếp từ mã nguồn ba repository.'}
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:items-start">
          {projects.map((project, index) => (
            <ProjectBand key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="relative z-10 mt-16 space-y-5 sm:mt-24">
          <p className="text-meta font-bold tracking-[0.04em] text-[var(--text-primary)] uppercase">
            {locale === 'en'
              ? 'Interactive System Boundaries'
              : 'Sơ đồ Ranh giới Hệ thống Tương tác'}
          </p>
          <SystemTopologyStage />
        </div>
      </section>

      {/* Section 4: About Me + Verified Engineering Focus */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="mx-auto max-w-[1380px] border-t border-[var(--border-hairline)] px-5 py-16 sm:px-10 sm:py-24 lg:px-14"
      >
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <h2
            id="about-heading"
            className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] tracking-[-0.01em] text-[var(--text-primary)] uppercase"
          >
            {locale === 'en' ? (
              <>
                About <span className="text-[var(--accent)]">Me</span>
              </>
            ) : (
              <>
                Về <span className="text-[var(--accent)]">Mình</span>
              </>
            )}
          </h2>

          <div className="space-y-6">
            <p className="max-w-[65ch] text-[clamp(1.125rem,1.65vw,1.45rem)] leading-[1.5] text-[var(--text-primary)]">
              {locale === 'en'
                ? `${siteConfig.ownerName} designs verifiable .NET APIs, local-first desktop cryptography tools, and static web architectures with strict trust boundaries.`
                : `${siteConfig.ownerName} thiết kế các API .NET có ranh giới tin cậy chặt chẽ, công cụ mật mã cục bộ trên desktop và kiến trúc web tĩnh tốc độ cao.`}
            </p>

            <div className="flex flex-wrap gap-2.5">
              {ABOUT_PILLS.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border-[1.5px] border-[var(--text-primary)] px-3.5 py-1 text-[0.8125rem] font-semibold text-[var(--text-primary)]"
                >
                  {pill}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-meta text-[var(--text-muted)]">
              <span className="font-medium text-[var(--text-primary)]">{roleLabel}</span>
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="bp-focus-ring bp-transition-colors font-medium text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)]"
              >
                github.com/ThanhQuy-coder
              </a>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="bp-focus-ring bp-transition-colors font-medium text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)]"
              >
                {siteConfig.contactEmail}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-[var(--border-hairline)] pt-12">
          <h3 className="font-display text-[clamp(1.65rem,3vw,2.5rem)] leading-none text-[var(--text-primary)] uppercase">
            {locale === 'en' ? 'Verified Engineering Focus' : 'Trọng tâm Kỹ thuật đã Kiểm chứng'}
          </h3>

          <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {ENGINEERING_AREAS.map((area) => (
              <div
                key={area.id}
                className="space-y-2.5 border-t border-[var(--border-hairline)] pt-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-body font-bold text-[var(--text-primary)]">
                    {t(area.title)}
                  </h4>
                  <RouterLink
                    to={`/projects/${area.slug}`}
                    className="bp-focus-ring bp-transition-colors font-mono text-meta font-semibold text-[var(--accent)] hover:underline"
                  >
                    {area.sourceRepo} -&gt;
                  </RouterLink>
                </div>
                <p className="text-body max-w-[65ch] text-[var(--text-muted)]">{t(area.summary)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Contact CTA */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative mx-auto max-w-[1380px] border-t border-[var(--border-hairline)] px-5 pt-16 pb-20 sm:px-10 sm:pt-24 sm:pb-28 lg:px-14"
      >
        <PosterWordmark text="READY TO" variant="cta" />

        <PolaroidFrame
          src={siteConfig.avatarUrl}
          alt={
            locale === 'en'
              ? `${siteConfig.ownerName} portrait`
              : `Ảnh đại diện của ${siteConfig.ownerName}`
          }
          initials="TQ"
          tilt="right"
          className="relative z-10 mx-auto mt-3 w-[min(58vw,220px)] sm:-mt-10 sm:w-[min(30vw,275px)] lg:-mt-16 lg:w-[clamp(240px,20vw,295px)]"
        />

        <div className="relative z-20 mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between lg:mt-4">
          <h2
            id="contact-heading"
            className="font-display text-[clamp(3rem,7vw,7rem)] leading-[0.9] tracking-[-0.01em] text-[var(--text-primary)] uppercase"
          >
            {locale === 'en' ? 'Build Something?' : 'Cùng Xây Dựng?'}
          </h2>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="bp-focus-ring bp-transition-transform inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-4 text-[1.0625rem] font-extrabold text-[var(--accent-contrast)] shadow-[0_16px_32px_-12px_var(--accent-glow)] hover:-translate-y-0.5"
            >
              <span>{locale === 'en' ? 'Get in touch' : 'Liên hệ ngay'}</span>
              <span aria-hidden="true">-&gt;</span>
            </a>

            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="bp-focus-ring bp-transition-colors font-mono text-meta text-[var(--text-muted)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)]"
            >
              github.com/ThanhQuy-coder
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
