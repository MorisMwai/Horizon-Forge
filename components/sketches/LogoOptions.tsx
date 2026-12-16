/**
 * Logo options for Step D. Sketches only: shown on the preview-only /sketches page.
 * Colours come from theme tokens through currentColor and CSS variables, so each mark follows
 * the panel's theme. Every mark is decorative here (aria-hidden); the name stays real text.
 */

const fg = "hsl(var(--foreground))";
const accent = "hsl(var(--primary))";
const bg = "hsl(var(--background))";

type MarkProps = { size: number; small?: boolean };

/** 1. Monogram: M over a mirrored W in a rounded square, both drawn as one zigzag each. */
export function MonogramMark({ size, small }: MarkProps) {
  const w = small ? 3.4 : 2.6;
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 32 32" fill="none">
      <rect x="1" y="1" width="30" height="30" rx="7" fill={accent} />
      <polyline points="8,15 8,7 16,12.5 24,7 24,15" stroke={bg} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
      <polyline points="8,18 11.5,25 16,19.5 20.5,25 24,18" stroke={bg} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

/**
 * 2. Wordmark: lowercase "moris" with the i's dot drawn as a square node in the accent colour.
 * The sketch sets the letters in the site font; the final build would outline them to paths.
 */
export function WordmarkMark({ size }: { size: number }) {
  // viewBox units: 24 = 0.78em, so the stem (15.9 units) matches the x-height of IBM Plex Sans.
  return (
    <span aria-hidden className="inline-flex items-baseline font-semibold tracking-tight text-foreground" style={{ fontSize: size, lineHeight: 1 }}>
      mor
      <svg width={size * 0.26} height={size * 0.78} viewBox="0 0 8 24" className="mx-[0.03em]">
        <rect x="1.6" y="8.1" width="4.8" height="15.9" fill={fg} />
        <rect x="0.6" y="0" width="6.8" height="6.8" fill={accent} />
      </svg>
      s
    </span>
  );
}

/** 2, small: the distinctive letterform alone, an i whose dot is the accent node. */
export function WordmarkSmall({ size }: { size: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 32 32" fill="none">
      <rect x="1" y="1" width="30" height="30" rx="7" fill={fg} />
      <rect x="13" y="14" width="6" height="12" fill={bg} />
      <rect x="12" y="5" width="8" height="7" fill={accent} />
    </svg>
  );
}

/** 3. Flow path M: one stroke through five vertices, a node on each, the last one filled. */
export function FlowMark({ size, small }: MarkProps) {
  const pts: [number, number][] = small
    ? [[5, 27], [5, 6], [16, 18], [27, 6], [27, 27]]
    : [[5, 27], [5, 5], [16, 17], [27, 5], [27, 27]];
  const w = small ? 3.2 : 2;
  const r = small ? 3.6 : 3;
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 32 32" fill="none">
      <polyline points={pts.map((p) => p.join(",")).join(" ")} stroke={fg} strokeWidth={w} strokeLinejoin="round" />
      {pts.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill={i === pts.length - 1 ? accent : bg}
          stroke={i === pts.length - 1 ? accent : fg}
          strokeWidth={small ? 2.4 : 2}
        />
      ))}
    </svg>
  );
}
