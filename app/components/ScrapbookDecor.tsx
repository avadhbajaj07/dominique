import Image from 'next/image';

export function TornPaperEdge({
  variant = '01',
  className = '',
}: {
  variant?: '01' | '02';
  className?: string;
}) {
  const src =
    variant === '01'
      ? '/backgrounds/divider-01.webp'
      : '/backgrounds/divider-02.webp';
  const height = variant === '01' ? 208 : 246;

  return (
    <div className={`torn-divider ${className}`.trim()} aria-hidden="true">
      <Image
        src={src}
        alt=""
        width={2048}
        height={height}
        sizes="100vw"
        className="torn-divider__img"
      />
    </div>
  );
}

export function YellowRays({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 46L22 20M26 50L48 28M34 56L58 48"
        stroke="#FFCF25"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HandDrawnGlobe({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="48"
        cy="48"
        r="34"
        stroke="#35163F"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <ellipse
        cx="48"
        cy="48"
        rx="16"
        ry="34"
        stroke="#35163F"
        strokeWidth="2"
        strokeDasharray="3 2"
      />
      <path
        d="M16 42C30 46 66 46 80 42M18 58C34 54 62 54 78 58M26 26C38 30 58 30 70 26"
        stroke="#35163F"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M28 33C33 36 37 40 35 45C33 49 27 49 24 54C21 59 24 66 30 69C35 71 39 67 41 62C42 58 38 54 41 50C44 46 51 48 53 53C55 58 51 64 56 67C61 70 69 65 72 58"
        stroke="#35163F"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M55 24C59 26 65 28 66 34C67 39 60 41 56 38C53 35 51 28 55 24Z"
        stroke="#35163F"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FloralCornerAccent({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M60 32C65 18 76 18 74 33C86 24 95 32 82 44C97 44 97 56 82 56C93 66 86 76 74 66C76 80 65 82 60 67C55 82 44 80 46 66C34 76 27 66 38 56C23 56 23 44 38 44C25 32 34 24 46 33C44 18 55 18 60 32Z"
        fill="#FFF5E8"
        fillOpacity="0.65"
        stroke="#D91673"
        strokeOpacity="0.45"
        strokeWidth="1.6"
      />
      <circle cx="60" cy="50" r="8" fill="#FFCF25" fillOpacity="0.85" />
      <path
        d="M60 72C58 88 52 100 42 108M60 80C68 92 78 98 90 100"
        stroke="#35163F"
        strokeOpacity="0.45"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
