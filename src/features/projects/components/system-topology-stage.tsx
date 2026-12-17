import { useState, type KeyboardEvent } from 'react';
import { useLocale } from '@/lib/i18n-context';
import { RouterLink } from '@/lib/router';
import { cn } from '@/lib/utils';
import { projects } from '../data/projects';
import type { ProjectSlug } from '../types';

interface TopologyMeta {
  slug: ProjectSlug;
  domainLabel: { en: string; vi: string };
  boundarySummary: { en: string; vi: string };
  verifiedStack: string;
}

const TOPOLOGY_NODES: readonly TopologyMeta[] = [
  {
    slug: 'repairshop',
    domainLabel: {
      en: 'Backend & AI Boundary',
      vi: 'Backend & Ranh giới AI',
    },
    boundarySummary: {
      en: '.NET 10 Clean API owns PostgreSQL, 11-state ticket machine, and overrides AI quotes; FastAPI + local Ollama stay DB-isolated.',
      vi: 'API .NET 10 nắm PostgreSQL, máy trạng thái 11 bước và ghi đè báo giá AI; FastAPI + Ollama cục bộ không chạm DB.',
    },
    verifiedStack: 'ASP.NET Core 10 · PostgreSQL · React 19 · FastAPI · Ollama',
  },
  {
    slug: 'sap',
    domainLabel: {
      en: 'Local-First Cryptography',
      vi: 'Mật mã Cục bộ Windows',
    },
    boundarySummary: {
      en: '256-bit DEK + Argon2id + AEAD inside SQLite Blind Storage (encrypted_blob), Win32 DPAPI Quick Unlock, and AST-isolated modules.',
      vi: 'DEK 256-bit + Argon2id + AEAD trong SQLite Blind Storage (encrypted_blob), Win32 DPAPI Quick Unlock và module cách ly AST.',
    },
    verifiedStack: 'Python 3.12 · PySide6 · SQLite · Argon2id · AES-256-GCM',
  },
  {
    slug: 'ppe-landing-page',
    domainLabel: {
      en: 'Static Edge Delivery',
      vi: 'Phân phối Tĩnh qua Edge',
    },
    boundarySummary: {
      en: 'Blazor WASM Standalone (.NET 10) serving 18 categories and 219 products from two-tier JSON on Cloudflare Pages with zero DB.',
      vi: 'Blazor WASM Standalone (.NET 10) phục vụ 18 danh mục và 219 sản phẩm từ JSON hai tầng trên Cloudflare Pages, không DB.',
    },
    verifiedStack: '.NET 10 Blazor WASM · Two-Tier JSON · Cloudflare Pages',
  },
];

/**
 * Interactive dark-ink poster architectural stage linking the three verified source repositories.
 */
export function SystemTopologyStage() {
  const { locale, t } = useLocale();
  const [selectedSlug, setSelectedSlug] = useState<ProjectSlug>('repairshop');

  const activeMeta = TOPOLOGY_NODES.find((item) => item.slug === selectedSlug) ?? TOPOLOGY_NODES[0];
  const activeProject = projects.find((project) => project.slug === selectedSlug) ?? projects[0];

  const handleSvgKeyDown = (event: KeyboardEvent<SVGGElement>, slug: ProjectSlug) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setSelectedSlug(slug);
    }
  };

  if (!activeMeta || !activeProject) {
    return null;
  }

  return (
    <section
      aria-label={
        locale === 'en'
          ? 'Interactive verified system topology'
          : 'Sơ đồ tổng quan các hệ thống đã kiểm chứng'
      }
      className="poster-card poster-glow-green overflow-hidden rounded-[18px] border border-[var(--poster-card-border)] text-[var(--poster-card-ink)] shadow-[0_24px_48px_-20px_rgba(0,0,0,0.4)]"
    >
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--poster-card-border)] px-5 py-3.5 sm:px-7">
        <div
          role="tablist"
          aria-label={locale === 'en' ? 'Select system blueprint' : 'Chọn hệ thống'}
          className="flex flex-wrap items-center gap-1.5"
        >
          {TOPOLOGY_NODES.map((node) => {
            const project = projects.find((item) => item.slug === node.slug);
            const active = node.slug === selectedSlug;
            return (
              <button
                key={node.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedSlug(node.slug)}
                className={cn(
                  'bp-focus-ring bp-transition-colors cursor-pointer rounded-full px-3.5 py-1.5 text-[0.875rem] font-semibold',
                  active
                    ? 'bg-[var(--poster-card-accent)] text-[#071a0e]'
                    : 'text-[var(--poster-card-muted)] hover:bg-white/10 hover:text-white',
                )}
              >
                {project?.title ?? node.slug}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[0.875rem] text-[var(--poster-card-muted)]">
          {t(activeMeta.domainLabel)}
        </span>
      </div>

      <div className="relative z-10 grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.45fr_1fr] lg:items-center">
        <div className="overflow-hidden rounded-[12px] border border-[var(--poster-card-border)] bg-[var(--poster-card-surface)] p-3 sm:p-4">
          <svg
            viewBox="0 0 840 250"
            className="h-auto w-full"
            role="img"
            aria-label={
              locale === 'en'
                ? 'System topology connecting RepairShop, SAP, and PPE.LandingPage boundaries'
                : 'Sơ đồ kết nối ranh giới kiến trúc của RepairShop, SAP và PPE.LandingPage'
            }
          >
            {/* Reference axes */}
            <line
              x1="36"
              y1="125"
              x2="804"
              y2="125"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.5"
            />
            <line
              x1="285"
              y1="40"
              x2="285"
              y2="210"
              stroke="rgba(255,255,255,0.12)"
              strokeDasharray="4 4"
            />
            <line
              x1="555"
              y1="40"
              x2="555"
              y2="210"
              stroke="rgba(255,255,255,0.12)"
              strokeDasharray="4 4"
            />

            {/* Connecting flow paths */}
            <path
              d="M 250 125 L 305 125"
              fill="none"
              stroke={
                selectedSlug === 'repairshop'
                  ? 'var(--poster-card-accent)'
                  : 'rgba(255,255,255,0.28)'
              }
              strokeWidth="2"
              className="bp-flow-line"
            />
            <path
              d="M 535 125 L 590 125"
              fill="none"
              stroke={
                selectedSlug === 'sap' ? 'var(--poster-card-accent)' : 'rgba(255,255,255,0.28)'
              }
              strokeWidth="2"
              className="bp-flow-line"
            />

            {/* Node 1: RepairShop */}
            <g
              role="button"
              tabIndex={0}
              aria-pressed={selectedSlug === 'repairshop'}
              aria-label="RepairShop"
              onClick={() => setSelectedSlug('repairshop')}
              onKeyDown={(e) => handleSvgKeyDown(e, 'repairshop')}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x="24"
                y="42"
                width="226"
                height="166"
                rx="10"
                fill="var(--poster-card-elevated)"
                stroke={
                  selectedSlug === 'repairshop'
                    ? 'var(--poster-card-accent)'
                    : 'var(--poster-card-border-strong)'
                }
                strokeWidth={selectedSlug === 'repairshop' ? '2' : '1.25'}
              />
              <text
                x="44"
                y="74"
                fill="#ffffff"
                fontSize="16"
                fontWeight="700"
                fontFamily="Inter, sans-serif"
              >
                RepairShop
              </text>
              <text
                x="44"
                y="98"
                fill="var(--poster-card-accent)"
                fontSize="12"
                fontFamily="ui-monospace, monospace"
              >
                .NET 10 + PostgreSQL
              </text>
              <rect
                x="44"
                y="116"
                width="186"
                height="34"
                rx="6"
                fill="var(--poster-card-boundary-soft)"
                stroke="var(--poster-card-boundary)"
                strokeDasharray="4 3"
              />
              <text
                x="56"
                y="137"
                fill="var(--poster-card-boundary)"
                fontSize="11.5"
                fontFamily="ui-monospace, monospace"
              >
                AI isolated (no SQL)
              </text>
              <text
                x="44"
                y="180"
                fill="rgba(255,255,255,0.72)"
                fontSize="12"
                fontFamily="ui-monospace, monospace"
              >
                11-state machine
              </text>
            </g>

            {/* Node 2: SAP */}
            <g
              role="button"
              tabIndex={0}
              aria-pressed={selectedSlug === 'sap'}
              aria-label="SAP"
              onClick={() => setSelectedSlug('sap')}
              onKeyDown={(e) => handleSvgKeyDown(e, 'sap')}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x="307"
                y="42"
                width="226"
                height="166"
                rx="10"
                fill="var(--poster-card-elevated)"
                stroke={
                  selectedSlug === 'sap'
                    ? 'var(--poster-card-accent)'
                    : 'var(--poster-card-border-strong)'
                }
                strokeWidth={selectedSlug === 'sap' ? '2' : '1.25'}
              />
              <text
                x="327"
                y="74"
                fill="#ffffff"
                fontSize="16"
                fontWeight="700"
                fontFamily="Inter, sans-serif"
              >
                SAP
              </text>
              <text
                x="327"
                y="98"
                fill="var(--poster-card-accent)"
                fontSize="12"
                fontFamily="ui-monospace, monospace"
              >
                PySide6 + SQLite
              </text>
              <rect
                x="327"
                y="116"
                width="186"
                height="34"
                rx="6"
                fill="var(--poster-card-boundary-soft)"
                stroke="var(--poster-card-boundary)"
                strokeDasharray="4 3"
              />
              <text
                x="339"
                y="137"
                fill="var(--poster-card-boundary)"
                fontSize="11.5"
                fontFamily="ui-monospace, monospace"
              >
                Argon2id + Blind Blob
              </text>
              <text
                x="327"
                y="180"
                fill="rgba(255,255,255,0.72)"
                fontSize="12"
                fontFamily="ui-monospace, monospace"
              >
                3 AST-isolated apps
              </text>
            </g>

            {/* Node 3: PPE.LandingPage */}
            <g
              role="button"
              tabIndex={0}
              aria-pressed={selectedSlug === 'ppe-landing-page'}
              aria-label="PPE.LandingPage"
              onClick={() => setSelectedSlug('ppe-landing-page')}
              onKeyDown={(e) => handleSvgKeyDown(e, 'ppe-landing-page')}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x="590"
                y="42"
                width="226"
                height="166"
                rx="10"
                fill="var(--poster-card-elevated)"
                stroke={
                  selectedSlug === 'ppe-landing-page'
                    ? 'var(--poster-card-accent)'
                    : 'var(--poster-card-border-strong)'
                }
                strokeWidth={selectedSlug === 'ppe-landing-page' ? '2' : '1.25'}
              />
              <text
                x="610"
                y="74"
                fill="#ffffff"
                fontSize="16"
                fontWeight="700"
                fontFamily="Inter, sans-serif"
              >
                PPE.LandingPage
              </text>
              <text
                x="610"
                y="98"
                fill="var(--poster-card-accent)"
                fontSize="12"
                fontFamily="ui-monospace, monospace"
              >
                Blazor WASM (.NET 10)
              </text>
              <rect
                x="610"
                y="116"
                width="186"
                height="34"
                rx="6"
                fill="var(--poster-card-accent-soft)"
                stroke="var(--poster-card-accent)"
              />
              <text
                x="622"
                y="137"
                fill="var(--poster-card-accent)"
                fontSize="11.5"
                fontFamily="ui-monospace, monospace"
              >
                18 groups / 219 items
              </text>
              <text
                x="610"
                y="180"
                fill="rgba(255,255,255,0.72)"
                fontSize="12"
                fontFamily="ui-monospace, monospace"
              >
                Zero backend / CDN
              </text>
            </g>
          </svg>
        </div>

        <div className="space-y-4">
          <h3 className="font-display text-[clamp(1.9rem,3vw,2.65rem)] leading-[0.95] text-white uppercase">
            {activeProject.title}
          </h3>
          <p className="text-body max-w-[65ch] text-[var(--poster-card-muted)]">
            {t(activeMeta.boundarySummary)}
          </p>
          <p className="font-mono text-meta text-white/90">{activeMeta.verifiedStack}</p>
          <div className="pt-1">
            <RouterLink
              to={`/projects/${activeProject.slug}`}
              className="bp-focus-ring bp-transition-colors inline-flex items-center gap-2 rounded-full bg-[var(--poster-card-accent)] px-5 py-2.5 text-meta font-bold text-[#071a0e] hover:opacity-90"
            >
              <span>
                {locale === 'en'
                  ? `Read ${activeProject.title} case study`
                  : `Xem case study ${activeProject.title}`}
              </span>
              <span aria-hidden="true">-&gt;</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  );
}
