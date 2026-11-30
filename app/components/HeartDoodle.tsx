import type { CSSProperties } from 'react';

interface HeartDoodleProps {
  size?: 'sm' | 'md' | 'lg';
  rotation?: number;
  className?: string;
}

export function HeartDoodle({
  size = 'md',
  rotation = -10,
  className = '',
}: HeartDoodleProps) {
  const style = { '--heart-rot': `${rotation}deg` } as CSSProperties;

  return (
    <span
      className={`heart-doodle heart-doodle--${size} ${className}`.trim()}
      style={style}
      aria-hidden="true"
    >
      <img
        src="/decorations/heart-outline.webp"
        alt=""
        width={311}
        height={320}
        className="heart-doodle__img"
      />
    </span>
  );
}
