import { useState } from 'react';
import { cn } from '@/lib/utils';

export type PolaroidTilt = 'left' | 'right' | 'none';

export interface PolaroidFrameProps {
  src: string;
  alt: string;
  initials?: string;
  caption?: string;
  tilt?: PolaroidTilt;
  className?: string;
}

const tiltClasses: Record<PolaroidTilt, string> = {
  left: '-rotate-2 sm:-rotate-3',
  right: 'rotate-2 sm:rotate-3',
  none: 'rotate-0',
};

/**
 * Tilted white-bordered Polaroid portrait frame with a crisp archival SVG monogram fallback.
 */
export function PolaroidFrame({
  src,
  alt,
  initials = 'TQ',
  caption,
  tilt = 'left',
  className,
}: PolaroidFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = !imgFailed && src.trim().length > 0;

  return (
    <figure
      className={cn(
        'bp-transition-transform rounded-[6px] bg-[var(--polaroid-frame)] p-2.5 shadow-[0_28px_56px_-18px_rgba(0,0,0,0.42)]',
        tiltClasses[tilt],
        className,
      )}
    >
      <div className="aspect-[4/5] w-full overflow-hidden rounded-[3px] bg-[var(--poster-card-surface)]">
        {showImage ? (
          <img
            src={src}
            alt={alt}
            loading="eager"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <svg
            viewBox="0 0 320 400"
            role="img"
            aria-label={alt}
            className="h-full w-full bg-[var(--poster-card-surface)]"
          >
            <defs>
              <pattern id="polaroid-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path
                  d="M 32 0 L 0 0 0 32"
                  fill="none"
                  stroke="rgba(74, 222, 128, 0.14)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="320" height="400" fill="url(#polaroid-grid)" />
            <circle cx="160" cy="180" r="88" fill="rgba(74, 222, 128, 0.14)" />
            <circle
              cx="160"
              cy="180"
              r="88"
              fill="none"
              stroke="var(--poster-card-accent)"
              strokeWidth="2"
            />
            <text
              x="160"
              y="204"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="74"
              fontFamily="Anton, Impact, sans-serif"
              letterSpacing="2"
            >
              {initials}
            </text>
          </svg>
        )}
      </div>

      {caption ? (
        <figcaption className="mt-2 px-1 text-center font-mono text-[0.75rem] font-medium text-[#151515]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
