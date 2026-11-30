import type { CSSProperties } from 'react';

type TearVariant = 'a' | 'b' | 'c';

const TEAR_PATHS: Record<TearVariant, { shadow: string; fiber: string; fill: string }> = {
  a: {
    shadow:
      'M0,20 L48,14 96,21 154,11 212,18 274,9 332,19 396,12 454,20 518,10 582,17 646,9 710,18 776,11 840,21 904,10 968,19 1032,12 1098,20 1164,11 1230,19 1296,13 1362,21 1440,14 L1440,44 L0,44 Z',
    fiber:
      'M0,18 L48,11 96,19 154,8 212,16 274,6 332,17 396,9 454,18 518,7 582,15 646,6 710,16 776,8 840,19 904,7 968,17 1032,9 1098,18 1164,8 1230,17 1296,10 1362,19 1440,11 L1440,44 L0,44 Z',
    fill:
      'M0,24 L48,17 96,25 154,14 212,22 274,13 332,23 396,15 454,24 518,14 582,21 646,13 710,22 776,15 840,25 904,14 968,23 1032,16 1098,24 1164,15 1230,23 1296,16 1362,25 1440,18 L1440,44 L0,44 Z',
  },
  b: {
    shadow:
      'M0,15 L62,21 124,12 188,20 250,10 318,19 384,12 448,21 516,11 584,19 650,13 718,21 786,11 852,18 920,10 986,20 1054,12 1120,21 1188,11 1254,19 1322,12 1384,20 1440,13 L1440,44 L0,44 Z',
    fiber:
      'M0,12 L62,19 124,9 188,18 250,7 318,17 384,9 448,19 516,8 584,17 650,10 718,19 786,8 852,16 920,7 986,18 1054,9 1120,19 1188,8 1254,17 1322,9 1384,18 1440,10 L1440,44 L0,44 Z',
    fill:
      'M0,19 L62,25 124,16 188,24 250,14 318,23 384,16 448,25 516,15 584,23 650,17 718,25 786,15 852,22 920,14 986,24 1054,16 1120,25 1188,15 1254,23 1322,16 1384,24 1440,17 L1440,44 L0,44 Z',
  },
  c: {
    shadow:
      'M0,19 L54,11 112,20 174,13 236,21 298,10 364,18 426,11 492,20 556,12 622,19 688,10 752,19 818,12 882,21 948,11 1012,19 1078,13 1144,20 1210,11 1276,19 1344,12 1402,20 1440,15 L1440,44 L0,44 Z',
    fiber:
      'M0,17 L54,8 112,18 174,10 236,19 298,7 364,16 426,8 492,18 556,9 622,17 688,7 752,17 818,9 882,19 948,8 1012,17 1078,10 1144,18 1210,8 1276,17 1344,9 1402,18 1440,12 L1440,44 L0,44 Z',
    fill:
      'M0,23 L54,15 112,24 174,17 236,25 298,14 364,22 426,15 492,24 556,16 622,23 688,14 752,23 818,16 882,25 948,15 1012,23 1078,17 1144,24 1210,15 1276,23 1344,16 1402,24 1440,19 L1440,44 L0,44 Z',
  },
};

export function TornPaperEdge({
  colorVar,
  variant = 'a',
  className = '',
}: {
  colorVar: string;
  variant?: TearVariant;
  className?: string;
}) {
  const paths = TEAR_PATHS[variant];
  const style = { '--tear-fill': `var(${colorVar})` } as CSSProperties;

  return (
    <div className={`torn-divider ${className}`.trim()} aria-hidden="true" style={style}>
      <svg viewBox="0 0 1440 44" preserveAspectRatio="none">
        <path d={paths.shadow} fill="rgba(53, 22, 63, 0.025)" />
        <path d={paths.fiber} fill="rgba(255, 253, 249, 0.34)" />
        <path d={paths.fill} fill="var(--tear-fill)" />
      </svg>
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
