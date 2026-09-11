import { useMemo } from "react";

const SIZE = 25;

/** Small deterministic PRNG so every venue gets a stable pattern. */
const mulberry32 = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const hash = (text: string) => [...text].reduce((acc, ch) => (Math.imul(acc, 31) + ch.charCodeAt(0)) | 0, 7);

const inFinder = (x: number, y: number) => {
  const corners = [
    [0, 0],
    [SIZE - 7, 0],
    [0, SIZE - 7],
  ];
  return corners.some(([cx, cy]) => x >= cx - 1 && x <= cx + 7 && y >= cy - 1 && y <= cy + 7);
};

/**
 * Decorative QR-style pattern for the app mockups. It is intentionally not a valid,
 * scannable code (no format/version info), so nobody lands on a random URL.
 */
const FakeQr = ({ seed, className }: { seed: string; className?: string }) => {
  const modules = useMemo(() => {
    const rand = mulberry32(hash(seed));
    let d = "";
    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        if (!inFinder(x, y) && rand() > 0.52) d += `M${x} ${y}h1v1h-1z`;
      }
    }
    return d;
  }, [seed]);

  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x + 0.5} y={y + 0.5} width={6} height={6} rx={1.4} fill="none" stroke="currentColor" strokeWidth={1} />
      <rect x={x + 2} y={y + 2} width={3} height={3} rx={0.6} fill="currentColor" />
    </g>
  );

  return (
    <svg viewBox={`-1 -1 ${SIZE + 2} ${SIZE + 2}`} className={className} aria-hidden="true" shapeRendering="crispEdges">
      <path d={modules} fill="currentColor" />
      {finder(0, 0)}
      {finder(SIZE - 7, 0)}
      {finder(0, SIZE - 7)}
    </svg>
  );
};

export default FakeQr;
