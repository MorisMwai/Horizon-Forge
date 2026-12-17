"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * A single row of cards that scrolls sideways (swipe, trackpad, keyboard or the arrow buttons) so a
 * growing list keeps one row's height. Nothing moves on its own. Without JS the row still scrolls
 * natively and the buttons stay hidden. The first card cut off at the right edge gets data-peek="true", so the
 * list can highlight what comes next.
 */
export function ScrollRow({ label, heading, children }: { label: string; heading?: ReactNode; children: ReactNode }) {
  const rowRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const row = rowRef.current;
    if (!row) return;
    setEdges({ start: row.scrollLeft <= 1, end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 1 });
    // Mark the first card that is only partly in view, so it can be highlighted as "next".
    const rowRight = row.getBoundingClientRect().right;
    let marked = false;
    for (const card of Array.from(row.children) as HTMLElement[]) {
      const peeking = !marked && card.getBoundingClientRect().right > rowRight + 1;
      if (peeking) marked = true;
      if (peeking) card.dataset.peek = "true";
      else delete card.dataset.peek;
    }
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
    "inline-flex size-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors duration-fast hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";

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
        className="-mx-1 flex snap-x snap-mandatory scroll-px-1 gap-3 overflow-x-auto scroll-smooth px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:scroll-auto"
      >
        {children}
      </ul>
    </div>
  );
}
