import { cn } from '@/lib/utils';

export type PosterWordmarkVariant = 'hero' | 'cta' | 'ghost' | 'code';

export interface PosterWordmarkProps {
  text: string;
  variant?: PosterWordmarkVariant;
  className?: string;
}

const variantClasses: Record<PosterWordmarkVariant, string> = {
  hero: 'poster-word text-[clamp(4.2rem,18.2vw,17rem)]',
  cta: 'poster-word text-[clamp(4.4rem,19.5vw,18rem)]',
  ghost: 'poster-word-ghost text-[clamp(4.2rem,18.2vw,17rem)]',
  code: 'poster-word text-[clamp(6rem,24vw,17rem)]',
};

/**
 * Giant outlined-gradient editorial display wordmark anchored across poster sections.
 */
export function PosterWordmark({ text, variant = 'hero', className }: PosterWordmarkProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'block w-full text-center whitespace-nowrap select-none',
        variantClasses[variant],
        className,
      )}
    >
      {text}
    </span>
  );
}
