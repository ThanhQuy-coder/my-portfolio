import { cn } from '@/lib/utils';

export interface MarqueeBandProps {
  items: readonly string[];
  ariaLabel: string;
  className?: string;
}

/**
 * Full-bleed solid accent ticker band separating the Hero from Selected Work.
 */
export function MarqueeBand({ items, ariaLabel, className }: MarqueeBandProps) {
  if (items.length === 0) {
    return null;
  }

  const renderGroup = (isDuplicate: boolean) => (
    <div
      aria-hidden={isDuplicate ? 'true' : undefined}
      className="flex shrink-0 items-center gap-6 pr-6 sm:gap-9 sm:pr-9"
    >
      {items.map((item) => (
        <span
          key={`${isDuplicate ? 'dup' : 'main'}-${item}`}
          className="inline-flex items-center gap-6 sm:gap-9"
        >
          <span className="font-display text-[clamp(1.75rem,3.4vw,3.15rem)] leading-none tracking-[0.01em] whitespace-nowrap uppercase">
            {item}
          </span>
          <span aria-hidden="true" className="text-[1.15rem] opacity-75 sm:text-[1.5rem]">
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <section
      aria-label={ariaLabel}
      className={cn(
        'poster-marquee-band relative w-full overflow-hidden bg-[var(--accent)] py-4 text-[var(--accent-contrast)] sm:py-6',
        className,
      )}
    >
      <div className="poster-marquee-track">
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </section>
  );
}
