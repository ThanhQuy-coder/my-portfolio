import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export type BadgeVariant = 'default' | 'secondary' | 'outline';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-[var(--accent)] text-[var(--accent-contrast)] border-transparent',
  secondary: 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-transparent',
  outline: 'bg-transparent text-[var(--text-muted)] border-[var(--border-hairline)]',
};

/**
 * Compact semantic status label component.
 */
export function Badge({ className, variant = 'secondary', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border px-2.5 py-0.5 font-mono text-[0.875rem] font-medium',
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}
