import type { CSSProperties, ReactNode } from 'react';

export type PaperLabelVariant = 'yellow' | 'pink' | 'blue' | 'lavender';

interface PaperLabelProps {
  variant: PaperLabelVariant;
  children: ReactNode;
  rotation?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const STRIP_MAP: Record<
  PaperLabelVariant,
  { src: string; width: number; height: number }
> = {
  yellow: { src: '/decorations/strip-yellow.webp', width: 720, height: 210 },
  pink: { src: '/decorations/strip-pink.webp', width: 960, height: 248 },
  blue: { src: '/decorations/strip-blue.webp', width: 720, height: 189 },
  lavender: { src: '/decorations/strip-lavender.webp', width: 720, height: 213 },
};

export function PaperLabel({
  variant,
  children,
  rotation = -1.5,
  size = 'md',
  className = '',
}: PaperLabelProps) {
  const strip = STRIP_MAP[variant];
  const style = { '--label-rot': `${rotation}deg` } as CSSProperties;

  return (
    <span
      className={`paper-label paper-label--${size} paper-label--${variant} ${className}`.trim()}
      style={style}
    >
      <img
        src={strip.src}
        alt=""
        width={strip.width}
        height={strip.height}
        aria-hidden="true"
        className="paper-label__bg"
      />
      <span className="paper-label__text">{children}</span>
    </span>
  );
}
