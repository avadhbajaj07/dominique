import type { MouseEventHandler, ReactNode, CSSProperties } from 'react';
import { isExternalHref } from '../lib/links';
import {
  AnimatedButtonIcon,
  type ScrapbookIconName,
} from './AnimatedButtonIcon';
import styles from './scrapbook-button.module.css';

export type ScrapbookButtonVariant =
  | 'painted'
  | 'ivory'
  | 'tape'
  | 'yellow'
  | 'blue'
  | 'pink'
  | 'lavender'
  | 'handwritten';

export type ScrapbookButtonSize = 'primary' | 'secondary';

interface ScrapbookButtonProps {
  variant: ScrapbookButtonVariant;
  icon: ScrapbookIconName;
  size?: ScrapbookButtonSize;
  rotation?: number;
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  ariaExpanded?: boolean;
  children: ReactNode;
  className?: string;
}

const PAPER_BG: Partial<
  Record<ScrapbookButtonVariant, { src: string; width: number; height: number }>
> = {
  painted: { src: '/decorations/strip-pink.webp', width: 960, height: 248 },
  pink: { src: '/decorations/strip-pink.webp', width: 960, height: 248 },
  yellow: { src: '/decorations/strip-yellow.webp', width: 720, height: 210 },
  blue: { src: '/decorations/strip-blue.webp', width: 720, height: 189 },
  lavender: { src: '/decorations/strip-lavender.webp', width: 720, height: 213 },
  ivory: { src: '/decorations/testimonial-paper.webp', width: 1536, height: 1024 },
  tape: { src: '/decorations/masking-tape.webp', width: 2048, height: 682 },
  handwritten: { src: '/decorations/yellow-swoosh.webp', width: 720, height: 109 },
};

const VARIANT_CLASS: Record<ScrapbookButtonVariant, string> = {
  painted: styles.variantPainted,
  pink: styles.variantPink,
  yellow: styles.variantYellow,
  blue: styles.variantBlue,
  lavender: styles.variantLavender,
  ivory: styles.variantIvory,
  tape: styles.variantTape,
  handwritten: styles.variantHandwritten,
};

export function ScrapbookButton({
  variant,
  icon,
  size = 'primary',
  rotation = -1.5,
  href,
  onClick,
  disabled = false,
  type = 'button',
  ariaExpanded,
  children,
  className = '',
}: ScrapbookButtonProps) {
  const bg = PAPER_BG[variant];
  const style = { '--sb-rot': `${rotation}deg` } as CSSProperties;

  const classes = [
    styles.btn,
    VARIANT_CLASS[variant],
    size === 'secondary' ? styles.sizeSecondary : styles.sizePrimary,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {bg && (
        <img
          src={bg.src}
          alt=""
          width={bg.width}
          height={bg.height}
          aria-hidden="true"
          className={
            variant === 'handwritten' ? styles.handwrittenSwoosh : styles.paperBg
          }
        />
      )}
      <span className={styles.inner}>
        <span className={styles.label}>{children}</span>
        <span className={styles.iconWrap} aria-hidden="true">
          <AnimatedButtonIcon icon={icon} />
        </span>
      </span>
    </>
  );

  if (href) {
    const external = isExternalHref(href);
    return (
      <a
        href={href}
        className={classes}
        style={style}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      style={style}
      disabled={disabled}
      aria-expanded={ariaExpanded}
      onClick={onClick}
    >
      {content}
    </button>
  );
}
