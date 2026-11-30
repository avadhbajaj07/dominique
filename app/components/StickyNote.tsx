import type { CSSProperties, ReactNode } from 'react';

interface StickyNoteProps {
  children: ReactNode;
  rotation?: number;
  className?: string;
}

export function StickyNote({
  children,
  rotation = -5,
  className = '',
}: StickyNoteProps) {
  const style = { '--sticky-rot': `${rotation}deg` } as CSSProperties;

  return (
    <div
      className={`sticky-note-pin ${className}`.trim()}
      style={style}
    >
      <img
        src="/decorations/sticky-note-pin.webp"
        alt=""
        width={625}
        height={640}
        aria-hidden="true"
        className="sticky-note-pin__bg"
      />
      <div className="sticky-note-pin__content">{children}</div>
    </div>
  );
}
