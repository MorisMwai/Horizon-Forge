"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/**
 * "moris" in Morse code, as a quiet signature in the footer. No caption: it's there for whoever
 * decodes it. Primary color, last dot in the secondary color like the logo's end node.
 *
 * Motion: when it first scrolls into view it is keyed out once, like a transmission. A faint
 * track shows every symbol from the start; each dot lights up and each dash draws from the left
 * for its own length, with real Morse spacing between them. Nothing loops or replays.
 * Without JavaScript or under reduced motion it is simply drawn, lit.
 */

const MESSAGE = "moris";
const CODE: Record<string, string> = { m: "--", o: "---", r: ".-.", i: "..", s: "..." };

/** One Morse unit: a dot is 1 unit long, a dash 3, a gap inside a letter 1, between letters 3. */
const UNIT_PX = 5;
const UNIT_MS = 50;
const HEIGHT = UNIT_PX;

type MorseMark = { kind: "dot" | "dash"; x: number; startMs: number; durationMs: number };

function layout(): { symbols: MorseMark[]; width: number } {
  const symbols: MorseMark[] = [];
  let unit = 0;
  MESSAGE.split("").forEach((letter, li) => {
    if (li > 0) unit += 3;
    CODE[letter].split("").forEach((mark, mi) => {
      if (mi > 0) unit += 1;
      const length = mark === "-" ? 3 : 1;
      symbols.push({
        kind: mark === "-" ? "dash" : "dot",
        x: unit * UNIT_PX,
        startMs: unit * UNIT_MS,
        durationMs: length * UNIT_MS,
      });
      unit += length;
    });
  });
  return { symbols, width: unit * UNIT_PX };
}

const { symbols, width } = layout();

function Shape({ s, className, style }: { s: MorseMark; className: string; style?: CSSProperties }) {
  return s.kind === "dot" ? (
    <circle cx={s.x + UNIT_PX / 2} cy={HEIGHT / 2} r={UNIT_PX / 2} className={className} style={style} />
  ) : (
    <rect x={s.x} y={0} width={UNIT_PX * 3} height={HEIGHT} rx={UNIT_PX / 2} className={className} style={style} />
  );
}

export function MorseSignature() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.state = "pending";
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          // Next frame, so the pending state has painted and the transitions run.
          requestAnimationFrame(() => {
            el.dataset.state = "sent";
          });
          io.disconnect();
        }
      },
      { threshold: 1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      role="img"
      aria-label="A short message in Morse code"
      viewBox={`0 0 ${width} ${HEIGHT}`}
      width={width}
      height={HEIGHT}
      className="morse block overflow-visible"
    >
      {symbols.map((s, i) => (
        <Shape key={`track-${i}`} s={s} className="fill-border" />
      ))}
      {symbols.map((s, i) => (
        <Shape
          key={`lit-${i}`}
          s={s}
          className={`morse-${s.kind} ${i === symbols.length - 1 ? "fill-flow-human" : "fill-primary"}`}
          style={{ transitionDelay: `${s.startMs}ms`, transitionDuration: `${s.kind === "dash" ? s.durationMs : 80}ms` }}
        />
      ))}
    </svg>
  );
}
