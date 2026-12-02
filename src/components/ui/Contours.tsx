/**
 * Terraced contour lines — a quiet nod to Nepal's hillside terraces.
 * Generated deterministically on the server (no randomness, no client JS).
 */
type Props = { lines?: number; className?: string; seed?: number };

function smoothPath(points: [number, number][]) {
  let d = `M${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

export function Contours({ lines = 16, className = "", seed = 1 }: Props) {
  const paths: string[] = [];
  for (let i = 0; i < lines; i++) {
    const pts: [number, number][] = [];
    const base = 120 + i * 46;
    const amp = 18 + i * 2.6;
    for (let x = -60; x <= 1500; x += 60) {
      const y =
        base +
        amp * Math.sin(x / 260 + i * 0.32 + seed) +
        amp * 0.55 * Math.sin(x / 113 - i * 0.21 + seed * 2) -
        Math.max(0, 140 - Math.abs(x - 980) / 3.2) * (1 - i / lines) * 0.9;
      pts.push([x, y]);
    }
    paths.push(smoothPath(pts));
  }
  return (
    <svg
      aria-hidden
      focusable="false"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      {paths.map((d, i) => (
        <path key={i} d={d} stroke="currentColor" strokeWidth={i % 4 === 0 ? 1.1 : 0.7} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  );
}
