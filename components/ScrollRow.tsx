"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * A single row of cards that scrolls sideways (swipe, trackpad, keyboard or the arrow buttons) so a
 * growing list keeps one row's height. Nothing moves on its own. Without JS the row still scrolls
 * natively and the buttons stay hidden. Edges fade where more cards wait
 * (globals.css .scroll-fade), so a cut-off card reads as "more this way".
 */
export function ScrollRow({ label, heading, children }: { label: string; heading?: ReactNode; children: ReactNode }) {
  const rowRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    setEdges({ start: row.scrollLeft <= 1, end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 1 });
  }, []);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    update();
    row.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(row);
    return () => {
      row.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, [update]);

  const step = (direction: 1 | -1) => {
    const row = rowRef.current;
    const card = row?.firstElementChild as HTMLElement | null;
    if (!row || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: direction * (card.offsetWidth + 12), behavior: reduce ? "auto" : "smooth" });
  };

  const button =
    "press inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors duration-fast hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";

  return (
    // min-w-0: inside a grid column the row must not grow to its content width.
    <div className="min-w-0">
      <div className="mb-3 flex items-center justify-end gap-2">
        {heading ? <div className="mr-auto min-w-0">{heading}</div> : null}
        <button type="button" className={`${button} no-js:hidden`} onClick={() => step(-1)} disabled={edges.start} aria-label={`Previous ${label}`}>
          <ChevronLeft aria-hidden className="size-4" />
        </button>
        <button type="button" className={`${button} no-js:hidden`} onClick={() => step(1)} disabled={edges.end} aria-label={`Next ${label}`}>
          <ChevronRight aria-hidden className="size-4" />
        </button>
      </div>
      <ul
        ref={rowRef}
        tabIndex={0}
        aria-label={`${label}, scrolls sideways`}
        style={{ "--fade-start": edges.start ? "0px" : "3rem", "--fade-end": edges.end ? "0px" : "3rem" } as CSSProperties}
        className="scroll-fade -mx-1 flex snap-x snap-mandatory scroll-px-1 gap-3 overflow-x-auto scroll-smooth px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:scroll-auto"
      >
        {children}
      </ul>
    </div>
  );
}
