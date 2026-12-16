import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface SectionHeadingProps {
  id?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Primary section heading adhering to the 3-size body typography discipline without eyebrow kickers.
 */
export function SectionHeading({ id, children, className }: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className={cn(
        'text-section font-semibold text-[var(--text-primary)] tracking-[-0.025em]',
        className,
      )}
    >
      {children}
    </h2>
  );
}
