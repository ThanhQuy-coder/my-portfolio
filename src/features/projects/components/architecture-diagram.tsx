import { useId, useState, type KeyboardEvent } from 'react';
import { useLocale } from '@/lib/i18n-context';
import { cn } from '@/lib/utils';
import type { DiagramNode, ProjectDiagram, ProjectSlug } from '../types';

export interface ArchitectureDiagramProps {
  diagram: ProjectDiagram;
}

interface NodePosition {
  x: number;
  y: number;
  w: number;
  h: number;
}

const NODE_LAYOUTS: Record<ProjectSlug, Record<string, NodePosition>> = {
  repairshop: {
    'react-client': { x: 20, y: 80, w: 176, h: 92 },
    'dotnet-api': { x: 238, y: 42, w: 204, h: 120 },
    'postgres-db': { x: 238, y: 196, w: 204, h: 80 },
    'ai-boundary': { x: 484, y: 66, w: 168, h: 80 },
    'fastapi-mas': { x: 694, y: 42, w: 190, h: 108 },
    'local-ollama': { x: 694, y: 188, w: 190, h: 88 },
  },
  sap: {
    'unlock-inputs': { x: 20, y: 36, w: 192, h: 100 },
    'argon2-kdf': { x: 254, y: 36, w: 186, h: 100 },
    'aead-dek': { x: 482, y: 36, w: 194, h: 100 },
    'blind-sqlite': { x: 716, y: 36, w: 168, h: 100 },
    'os-guards': { x: 20, y: 178, w: 420, h: 92 },
    'isolated-modules': { x: 476, y: 178, w: 408, h: 92 },
  },
  'ppe-landing-page': {
    'cf-edge': { x: 20, y: 48, w: 192, h: 108 },
    'blazor-wasm': { x: 248, y: 48, w: 200, h: 108 },
    'json-tier': { x: 484, y: 48, w: 190, h: 108 },
    'catalog-filter': { x: 708, y: 48, w: 176, h: 108 },
    'detail-view': { x: 248, y: 190, w: 426, h: 82 },
  },
};

interface ConnectorLine {
  d: string;
  boundary?: boolean;
}

const CONNECTORS: Record<ProjectSlug, readonly ConnectorLine[]> = {
  repairshop: [
    { d: 'M 196 114 L 238 114' },
    { d: 'M 340 162 L 340 196' },
    { d: 'M 442 106 L 484 106', boundary: true },
    { d: 'M 652 106 L 694 106', boundary: true },
    { d: 'M 789 150 L 789 188' },
  ],
  sap: [
    { d: 'M 212 86 L 254 86' },
    { d: 'M 440 86 L 482 86' },
    { d: 'M 676 86 L 716 86', boundary: true },
    { d: 'M 116 136 L 116 178' },
    { d: 'M 440 224 L 476 224', boundary: true },
  ],
  'ppe-landing-page': [
    { d: 'M 212 102 L 248 102', boundary: true },
    { d: 'M 448 102 L 484 102' },
    { d: 'M 674 102 L 708 102' },
    { d: 'M 348 156 L 348 190' },
    { d: 'M 796 156 L 796 231 L 674 231' },
  ],
};

/**
 * Interactive dark-ink poster SVG architecture diagram grounded in verified repository structure.
 */
export function ArchitectureDiagram({ diagram }: ArchitectureDiagramProps) {
  const { locale, t, tList } = useLocale();
  const captionId = useId();
  const [activeId, setActiveId] = useState<string>(() => diagram.nodes[0]?.id ?? '');

  const resolvedActiveNode: DiagramNode | undefined =
    diagram.nodes.find((node) => node.id === activeId) ?? diagram.nodes[0];

  const layoutMap = NODE_LAYOUTS[diagram.variant];
  const connectors = CONNECTORS[diagram.variant];

  const handleNodeKeyDown = (event: KeyboardEvent<SVGGElement>, nodeId: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setActiveId(nodeId);
    }
  };

  if (!resolvedActiveNode) {
    return null;
  }

  return (
    <figure
      aria-describedby={captionId}
      className="poster-card poster-glow-green overflow-hidden rounded-[18px] border border-[var(--poster-card-border)] text-[var(--poster-card-ink)] shadow-[0_24px_48px_-20px_rgba(0,0,0,0.4)]"
    >
      <div className="relative z-10 border-b border-[var(--poster-card-border)] px-5 py-4 sm:px-7">
        <h3 className="text-body font-bold text-white">{t(diagram.title)}</h3>
        <figcaption id={captionId} className="mt-1 text-meta text-[var(--poster-card-muted)]">
          {t(diagram.caption)}
        </figcaption>
      </div>

      {/* Keyboard-accessible tablist synchronized with SVG nodes */}
      <div
        role="tablist"
        aria-label={
          locale === 'en' ? 'Architecture diagram components' : 'Thành phần sơ đồ kiến trúc'
        }
        className="relative z-10 flex flex-wrap gap-1.5 border-b border-[var(--poster-card-border)] px-5 py-3 sm:px-7"
      >
        {diagram.nodes.map((node) => {
          const active = node.id === resolvedActiveNode.id;
          return (
            <button
              key={node.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(node.id)}
              className={cn(
                'bp-focus-ring bp-transition-colors cursor-pointer rounded-full px-3 py-1.5 text-[0.875rem] font-semibold',
                active
                  ? node.isBoundary
                    ? 'bg-[var(--poster-card-boundary)] text-[#1a1200]'
                    : 'bg-[var(--poster-card-accent)] text-[#071a0e]'
                  : 'text-[var(--poster-card-muted)] hover:bg-white/10 hover:text-white',
              )}
            >
              {node.label}
            </button>
          );
        })}
      </div>

      <div className="relative z-10 min-w-0 p-5 sm:p-7">
        <div className="max-w-full overflow-x-auto rounded-[12px] border border-[var(--poster-card-border)] bg-[var(--poster-card-surface)] p-3 sm:p-4">
          <svg
            viewBox="0 0 904 300"
            className="h-auto w-full min-w-[620px] sm:min-w-0"
            role="img"
            aria-label={t(diagram.title)}
          >
            {connectors.map((connector) => (
              <path
                key={connector.d}
                d={connector.d}
                fill="none"
                stroke={
                  connector.boundary
                    ? 'var(--poster-card-boundary)'
                    : 'var(--poster-card-border-strong)'
                }
                strokeWidth="2"
                className={connector.boundary ? 'bp-flow-line' : undefined}
              />
            ))}

            {diagram.nodes.map((node) => {
              const box = layoutMap[node.id];
              if (!box) {
                return null;
              }
              const active = node.id === resolvedActiveNode.id;
              const strokeColor = active
                ? node.isBoundary
                  ? 'var(--poster-card-boundary)'
                  : 'var(--poster-card-accent)'
                : node.isBoundary
                  ? 'var(--poster-card-boundary)'
                  : 'var(--poster-card-border-strong)';

              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={active}
                  aria-label={node.label}
                  onClick={() => setActiveId(node.id)}
                  onKeyDown={(e) => handleNodeKeyDown(e, node.id)}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={box.x}
                    y={box.y}
                    width={box.w}
                    height={box.h}
                    rx="8"
                    fill={active ? 'var(--poster-card-elevated)' : 'var(--poster-card-surface)'}
                    stroke={strokeColor}
                    strokeWidth={active ? '2.25' : '1.25'}
                    strokeDasharray={node.isBoundary ? '5 4' : undefined}
                  />
                  <text
                    x={box.x + 14}
                    y={box.y + 32}
                    fill="#ffffff"
                    fontSize="14.5"
                    fontWeight="700"
                    fontFamily="Inter, sans-serif"
                  >
                    {node.label}
                  </text>
                  <text
                    x={box.x + 14}
                    y={box.y + 56}
                    fill={
                      node.isBoundary ? 'var(--poster-card-boundary)' : 'var(--poster-card-accent)'
                    }
                    fontSize="11.5"
                    fontFamily="ui-monospace, monospace"
                  >
                    {node.shortLabel ?? t(node.layer)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Synchronized inspection panel (serves as accessible text equivalent for SVG) */}
        <div className="mt-5 rounded-[12px] border border-[var(--poster-card-border)] bg-[var(--poster-card-elevated)] p-4 sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="text-body font-bold text-white">{resolvedActiveNode.label}</h4>
            <span
              className={cn(
                'font-mono text-meta',
                resolvedActiveNode.isBoundary
                  ? 'text-[var(--poster-card-boundary)]'
                  : 'text-[var(--poster-card-accent)]',
              )}
            >
              {t(resolvedActiveNode.layer)}
            </span>
          </div>

          <p className="mt-2 max-w-[65ch] text-body text-white/90">
            {t(resolvedActiveNode.summary)}
          </p>

          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-body text-[var(--poster-card-muted)]">
            {tList(resolvedActiveNode.details).map((detail) => (
              <li key={detail} className="max-w-[65ch]">
                {detail}
              </li>
            ))}
          </ul>

          <p className="mt-4 border-t border-[var(--poster-card-border)] pt-3 font-mono text-meta break-words text-[var(--poster-card-muted)] [overflow-wrap:anywhere]">
            {locale === 'en' ? 'Verified in repo: ' : 'Xác minh trong repo: '}
            <span className="text-white">{resolvedActiveNode.evidence}</span>
          </p>
        </div>
      </div>
    </figure>
  );
}
