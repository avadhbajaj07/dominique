import type { CSSProperties } from 'react';

interface MaskingTapeProps {
  rotation?: number;
  className?: string;
}

export function MaskingTape({
  rotation = -2,
  className = '',
}: MaskingTapeProps) {
  const style = { '--tape-rot': `${rotation}deg` } as CSSProperties;

  return (
    <div
      className={`masking-tape ${className}`.trim()}
      style={style}
      aria-hidden="true"
    >
      <img
        src="/decorations/masking-tape.webp"
        alt=""
        width={2048}
        height={682}
        className="masking-tape__img"
      />
    </div>
  );
}
