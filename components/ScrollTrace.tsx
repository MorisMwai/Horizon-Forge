/**
 * Left-margin scroll trace: a dashed rail, a teal line that draws down it as the page scrolls, and
 * a small robot riding the tip (the one character on the site, approved by Moris on Dec 16). Decorative only. CSS does the motion,
 * see `.scroll-trace` in app/globals.css; this component ships no JavaScript.
 */
export function ScrollTrace() {
  return (
    <div
      aria-hidden
      className="scroll-trace pointer-events-none fixed bottom-28 top-28 z-10 w-10"
      style={{ left: "max(1rem, calc((100vw - var(--container-max)) / 2 - 4rem))" }}
    >
      <div className="absolute inset-y-0 left-1/2 w-0 -translate-x-1/2 border-l-2 border-dashed border-border" />
      <div className="scroll-trace-fill absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-flow-highlight" />
      <div className="scroll-trace-token absolute left-0 top-0">
        {/* A small robot with a teal check on its chest: automation that checks its own work. */}
        <svg viewBox="0 0 32 40" className="h-[50px] w-10" fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 3 V7" className="stroke-flow-line" />
          <circle cx="16" cy="3" r="2" className="fill-flow-highlight stroke-none" />
          <rect x="4" y="7" width="24" height="16" rx="6" className="fill-background stroke-flow-node-border" />
          <circle cx="11.5" cy="14.5" r="2" className="fill-foreground stroke-none" />
          <circle cx="20.5" cy="14.5" r="2" className="fill-foreground stroke-none" />
          <path d="M13 18.5 Q16 20.5 19 18.5" className="stroke-flow-line" />
          <path d="M8 29 H5 M24 29 H27" className="stroke-flow-node-border" />
          <rect x="8" y="25" width="16" height="13" rx="4" className="fill-background stroke-flow-node-border" />
          <path d="M12.5 31.5 L15 34 L19.5 29" className="stroke-flow-highlight" />
        </svg>
      </div>
    </div>
  );
}
