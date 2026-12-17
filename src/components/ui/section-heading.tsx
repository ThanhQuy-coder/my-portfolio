import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface SectionHeadingProps {
  id?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Primary section heading adhering to the Poster Editorial display typography scale.
 */
export function SectionHeading({ id, children, className }: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className={cn(
        'font-display text-[clamp(2rem,3.8vw,3.25rem)] leading-[0.96] tracking-[-0.01em] text-[var(--text-primary)] uppercase',
        className,
      )}
    >
      {children}
    </h2>
  );
}
