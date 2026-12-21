"use client";

import { Pause, Play } from "lucide-react";
import { useState, type ReactNode } from "react";

/**
 * Holds the moving Tools rows. Rows pause while hovered or focused (CSS), and this toggle, or a tap
 * on a row, pauses them all until pressed again. Under reduced motion the rows stand still and
 * scroll sideways instead, and the toggle hides. Without JS the rows still move and pause on hover.
 */
export function ToolMarquee({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="marquee min-w-0" data-paused={paused}>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="press marquee-toggle no-js:hidden inline-flex h-9 items-center gap-2 rounded-full border border-border bg-card px-3 text-label text-foreground transition-colors duration-fast hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {paused ? <Play aria-hidden className="size-3.5" /> : <Pause aria-hidden className="size-3.5" />}
          {paused ? "Play" : "Pause"}
          <span className="sr-only"> moving tool rows</span>
        </button>
      </div>
      {/* A tap on a row toggles too; the button above is the keyboard route. */}
      <div onClick={() => setPaused((p) => !p)} className="grid grid-cols-[minmax(0,1fr)] gap-8">
        {children}
      </div>
    </div>
  );
}
