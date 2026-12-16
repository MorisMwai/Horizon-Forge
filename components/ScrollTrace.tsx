/**
 * Left-margin scroll trace: a dashed rail, a teal line that draws down it as the page scrolls, and
 * the hero's geometric bot token (no face) riding the tip. Decorative only. CSS does the motion,
 * see `.scroll-trace` in app/globals.css; this component ships no JavaScript.
 */
export function ScrollTrace() {
  return (
    <div
      aria-hidden
      className="scroll-trace pointer-events-none fixed bottom-28 top-28 z-10 w-7"
      style={{ left: "max(1rem, calc((100vw - var(--container-max)) / 2 - 3.25rem))" }}
    >
      <div className="absolute inset-y-0 left-1/2 w-0 -translate-x-1/2 border-l-2 border-dashed border-border" />
      <div className="scroll-trace-fill absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-flow-highlight" />
      <div className="scroll-trace-token absolute left-0 top-0">
        <svg viewBox="0 0 28 28" className="size-7" fill="none" strokeWidth={2} strokeLinecap="round">
          <rect x="1" y="1" width="26" height="26" rx="6" className="fill-background stroke-flow-node-border" />
          <circle cx="14" cy="14" r="3.5" className="fill-flow-highlight stroke-flow-highlight" />
          <path d="M6 14 H9.5 M18.5 14 H22 M14 6 V9.5" className="stroke-flow-line" />
        </svg>
      </div>
    </div>
  );
}
