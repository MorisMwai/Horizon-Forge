import { Robot } from "@/components/Robot";

/**
 * Left-margin scroll trace: a dashed rail, a line in the primary color that draws down it as the page scrolls, and
 * the site's robot riding the tip (the one character on the site, approved by Moris on Dec 16).
 * CSS does the scroll motion, see `.scroll-trace` in app/globals.css. The rail ignores the pointer;
 * only the robot can be poked and dragged (components/Robot.tsx).
 */
export function ScrollTrace() {
  return (
    <div
      aria-hidden
      className="scroll-trace pointer-events-none fixed bottom-28 top-28 z-10 w-12"
      style={{ left: "max(1rem, calc((100vw - var(--container-max)) / 2 - 4.5rem))" }}
    >
      <div className="absolute inset-y-0 left-1/2 w-0 -translate-x-1/2 border-l-2 border-dashed border-border" />
      <div className="scroll-trace-fill absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-flow-highlight" />
      <div className="scroll-trace-token absolute inset-x-0 top-0">
        <Robot placement="rail" />
      </div>
    </div>
  );
}
