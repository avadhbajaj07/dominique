'use client';

import {
  useRef,
  type MouseEventHandler,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { isExternalHref } from '../lib/links';
import {
  AnimatedButtonIcon,
  type ButtonIconName,
} from './AnimatedButtonIcon';
import styles from './button-3d.module.css';

export type Button3DVariant =
  | 'raspberry'
  | 'lavender'
  | 'sky'
  | 'mint'
  | 'sunshine'
  | 'peach'
  | 'ivory'
  | 'plum';

export type Button3DSize = 'sm' | 'md' | 'lg';

interface Button3DProps {
  variant?: Button3DVariant;
  icon: ButtonIconName;
  size?: Button3DSize;
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  disabled?: boolean;
  magnetic?: boolean;
  ariaExpanded?: boolean;
  children: ReactNode;
  className?: string;
}

const VARIANT_CLASS: Record<Button3DVariant, string> = {
  raspberry: styles.variantRaspberry,
  lavender: styles.variantLavender,
  sky: styles.variantSky,
  mint: styles.variantMint,
  sunshine: styles.variantSunshine,
  peach: styles.variantPeach,
  ivory: styles.variantIvory,
  plum: styles.variantPlum,
};

const SIZE_CLASS: Record<Button3DSize, string> = {
  sm: styles.sizeSm,
  md: '',
  lg: styles.sizeLg,
};

export function Button3D({
  variant = 'raspberry',
  icon,
  size = 'md',
  href,
  onClick,
  disabled = false,
  magnetic = false,
  ariaExpanded,
  children,
  className = '',
}: Button3DProps) {
  const controlRef = useRef<HTMLAnchorElement & HTMLButtonElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!magnetic || disabled || event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const el = controlRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const xRatio = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const yRatio = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    const maxDeg = 8;

    el.style.setProperty('--rx', `${(-yRatio * maxDeg).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(xRatio * maxDeg).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    const el = controlRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  const classes = [
    styles.btn,
    VARIANT_CLASS[variant],
    SIZE_CLASS[size],
    magnetic ? styles.btnMagnetic : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span className={styles.label}>{children}</span>
      <span className={styles.iconBox} aria-hidden="true">
        <AnimatedButtonIcon icon={icon} />
      </span>
    </>
  );

  if (href) {
    const external = isExternalHref(href);
    return (
      <span className={styles.btnWrap}>
        <a
          ref={controlRef}
          href={href}
          className={classes}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          onClick={onClick}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          {content}
        </a>
      </span>
    );
  }

  return (
    <span className={styles.btnWrap}>
      <button
        ref={controlRef}
        type="button"
        className={classes}
        disabled={disabled}
        aria-expanded={ariaExpanded}
        onClick={onClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {content}
      </button>
    </span>
  );
}
