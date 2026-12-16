import { SectionHeading } from '@/components/ui';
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
 * Portfolio overview page featuring the blueprint hero topology and verified project case studies.
 */
export function HomePage() {
  const { locale, t } = useLocale();

  return (
    <div>
      {/* Opening viewport: bleeds seamlessly behind borderless header */}
      <section className="blueprint-grid relative -mt-[4.25rem] border-b border-[var(--border-hairline)] pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_at_top,var(--accent-soft),transparent_70%)]"
        />

        <div className="relative mx-auto max-w-6xl space-y-10 px-4 sm:px-8">
          <div className="max-w-4xl space-y-5">
            <h1
              tabIndex={-1}
              className="text-[clamp(2.35rem,6vw,4.5rem)] leading-[0.98] font-bold tracking-[-0.04em] text-[var(--text-primary)] focus:outline-none"
            >
              {locale === 'en'
                ? 'Systems built with explicit boundaries.'
                : 'Kiến trúc hệ thống với ranh giới rõ ràng.'}
            </h1>

            <p className="text-body max-w-[65ch] text-[var(--text-muted)]">
              {locale === 'en'
                ? `${siteConfig.ownerName}, Backend & Full-Stack Software Engineer building verifiable .NET APIs, local-first security tools, and static web apps.`
                : `${siteConfig.ownerName}, Kỹ sư Phần mềm Backend & Full-Stack xây dựng API .NET, công cụ bảo mật cục bộ và ứng dụng web tĩnh.`}
            </p>

            <div>
              <RouterLink
                to="/#systems"
                className="bp-focus-ring bp-transition-colors inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-2.5 text-meta font-semibold text-[var(--accent-contrast)] hover:opacity-90"
              >
                <span>{locale === 'en' ? 'Explore case studies' : 'Xem các case study'}</span>
                <span aria-hidden="true">-&gt;</span>
              </RouterLink>
            </div>
          </div>

          <SystemTopologyStage />
        </div>
      </section>

      {/* Case Studies Showcase */}
      <section
        id="systems"
        aria-labelledby="systems-heading"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-20"
      >
        <div className="mb-8 space-y-2">
          <SectionHeading id="systems-heading">
            {locale === 'en'
              ? 'Selected Architecture Case Studies'
              : 'Các Architecture Case Study tiêu biểu'}
          </SectionHeading>
          <p className="text-body max-w-[65ch] text-[var(--text-muted)]">
            {locale === 'en'
              ? 'Every claim, module boundary, and decision below traces directly to the three source repositories.'
              : 'Mọi mô tả, ranh giới module và quyết định kỹ thuật bên dưới đều đối chiếu trực tiếp từ mã nguồn của ba repository.'}
          </p>
        </div>

        <div>
          {projects.map((project) => (
            <ProjectBand key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* Verified Engineering Capabilities */}
      <section
        id="capabilities"
        aria-labelledby="capabilities-heading"
        className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-20">
          <SectionHeading id="capabilities-heading">
            {locale === 'en' ? 'Verified Engineering Focus' : 'Trọng tâm Kỹ thuật đã Kiểm chứng'}
          </SectionHeading>

          <div className="mt-8 grid gap-x-8 gap-y-8 md:grid-cols-2">
            {ENGINEERING_AREAS.map((area) => (
              <div
                key={area.id}
                className="border-t border-[var(--border-hairline)] pt-5 space-y-2.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-body font-semibold text-[var(--text-primary)]">
                    {t(area.title)}
                  </h3>
                  <RouterLink
                    to={`/projects/${area.slug}`}
                    className="bp-focus-ring bp-transition-colors font-mono text-meta text-[var(--accent)] hover:underline"
                  >
                    {area.sourceRepo}
                  </RouterLink>
                </div>
                <p className="text-body max-w-[65ch] text-[var(--text-muted)]">{t(area.summary)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Contact */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="border-t border-[var(--border-hairline)]"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-16 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:py-20">
          <div className="space-y-3">
            <SectionHeading id="contact-heading">
              {locale === 'en' ? 'Get in touch' : 'Liên hệ'}
            </SectionHeading>
            <p className="text-body max-w-[65ch] text-[var(--text-muted)]">
              {locale === 'en'
                ? 'Open to Backend and Full-Stack Software Engineer discussions. Source code and contact channels are linked directly below.'
                : 'Sẵn sàng trao đổi cho vị trí Backend và Full-Stack Software Engineer. Mã nguồn và kênh liên hệ trực tiếp bên cạnh.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="bp-focus-ring bp-transition-colors inline-flex items-center rounded-md bg-[var(--accent)] px-5 py-2.5 text-meta font-semibold text-[var(--accent-contrast)] hover:opacity-90"
            >
              {siteConfig.contactEmail}
            </a>
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="bp-focus-ring bp-transition-colors font-mono text-meta text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)]"
            >
              github.com/ThanhQuy-coder
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
