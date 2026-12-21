"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import type { FlowStep } from "@/lib/case-studies";
import { useHydrated } from "@/lib/use-hydrated";

/**
 * Case study flow diagram.
 *
 * Without JavaScript it is a plain ordered list with every step's detail under it.
 * The `js` class is set on <html> before first paint (app/layout.tsx), so the CSS picks the right
 * version from the start and nothing shifts on hydration.
 * With JavaScript each step becomes a button: click, tap or use the arrow keys (Home and End too)
 * to step through, and the active step's detail shows below the diagram. Nothing plays by itself.
 *
 * It draws in once when it first scrolls into view; under prefers-reduced-motion it is static.
 * Draw-in order is cause then effect: a step appears, its connector grows down, and the next step
 * appears as the connector reaches it (a 20 ms overlap so it reads as one motion, not a queue).
 */

/** Time between one step appearing and the next. */
const DRAW_STEP_MS = 140;
/** A connector starts this long after its step appears... */
const LINE_DELAY_MS = 40;
/** ...and takes this long, so it lands just after the next step starts (40 + 120 = 160 > 140). */
const LINE_MS = 120;
export function FlowDiagram({ steps, label }: { steps: FlowStep[]; label: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const interactive = useHydrated();
  const detailId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const draw = () => el.setAttribute("data-drawn", "true");
    if (typeof IntersectionObserver === "undefined") {
      draw();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          draw();
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (i: number, focus = false) => {
    const next = Math.max(0, Math.min(steps.length - 1, i));
    setActive(next);
    if (focus) buttons.current[next]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = {
      ArrowDown: i + 1,
      ArrowRight: i + 1,
      ArrowUp: i - 1,
      ArrowLeft: i - 1,
      Home: 0,
      End: steps.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      go(keys[e.key], true);
    }
  };

  const drawIn =
    "block motion-safe:translate-y-1 motion-safe:opacity-0 motion-safe:transition-[opacity,transform] motion-safe:duration-base motion-safe:ease-out motion-safe:group-data-[drawn=true]/flow:translate-y-0 motion-safe:group-data-[drawn=true]/flow:opacity-100";
  const nodeBase =
    "block w-full rounded-md border px-3 py-2 text-left text-small text-flow-label transition-colors duration-fast";

  return (
    <figure className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <figcaption className="mb-5 font-mono text-label uppercase text-muted-foreground">
        {label}
        <span className="sr-only no-js:hidden">. Use the arrow keys to step through.</span>
      </figcaption>
      <ol ref={ref} data-drawn="false" className="group/flow">
        {steps.map((s, i) => {
          const isActive = interactive && i === active;
          return (
            <li key={s.step} className="relative pb-6 pl-10 last:pb-0">
              {i < steps.length - 1 ? (
                <span
                  aria-hidden
                  style={{ transitionDelay: `${i * DRAW_STEP_MS + LINE_DELAY_MS}ms`, transitionDuration: `${LINE_MS}ms` }}
                  className="absolute left-[11px] top-7 h-[calc(100%-1.5rem)] w-px origin-top bg-flow-line motion-safe:scale-y-0 motion-safe:transition-transform motion-safe:ease-in-out motion-safe:group-data-[drawn=true]/flow:scale-y-100"
                />
              ) : null}
              {/* Outer span carries the one-time draw-in (with its stagger delay); the inner span
                  carries the active color, so stepping through is never delayed. */}
              <span
                aria-hidden
                style={{ transitionDelay: `${i * DRAW_STEP_MS}ms` }}
                className="absolute left-0 top-0.5 motion-safe:opacity-0 motion-safe:transition-opacity motion-safe:duration-base motion-safe:group-data-[drawn=true]/flow:opacity-100"
              >
                <span
                  className={`flex size-6 items-center justify-center rounded-full border font-mono text-[0.7rem] transition-colors duration-fast ${
                    isActive
                      ? "border-flow-highlight bg-flow-highlight text-background"
                      : "border-flow-node-border bg-flow-node text-flow-label"
                  }`}
                >
                  {i + 1}
                </span>
              </span>
              <span style={{ transitionDelay: `${i * DRAW_STEP_MS}ms` }} className={drawIn}>
              {interactive ? (
                <button
                  ref={(el) => {
                    buttons.current[i] = el;
                  }}
                  type="button"
                  tabIndex={i === active ? 0 : -1}
                  aria-current={isActive ? "step" : undefined}
                  aria-controls={detailId}
                  onClick={() => go(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`press ${nodeBase} cursor-pointer hover:border-flow-highlight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isActive ? "border-flow-highlight bg-flow-node" : "border-flow-node-border bg-flow-node"
                  }`}
                >
                  {s.step}
                </button>
              ) : (
                <div className={`${nodeBase} border-flow-node-border bg-flow-node`}>
                  {s.step}
                  {/* Only without JavaScript: the panel below shows the detail otherwise. */}
                  <span className="mt-1 block text-label text-muted-foreground js:hidden">{s.detail}</span>
                </div>
              )}
              </span>
            </li>
          );
        })}
      </ol>

      {/* Rendered in the server HTML too, so nothing shifts when the page hydrates. */}
      <div className="mt-6 border-t border-border pt-4 no-js:hidden">
          <div id={detailId} aria-live="polite" className="min-h-16">
            <p className="font-mono text-label uppercase text-muted-foreground">
              Step {active + 1} of {steps.length}
            </p>
            <p className="mt-1 text-small text-foreground">{steps[active].detail}</p>
          </div>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => go(active - 1)}
              disabled={active === 0}
              className="press inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-small text-foreground transition-colors duration-fast hover:border-primary disabled:opacity-40 disabled:hover:border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronLeft aria-hidden className="size-4" /> Previous
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              disabled={active === steps.length - 1}
              className="press inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-small text-foreground transition-colors duration-fast hover:border-primary disabled:opacity-40 disabled:hover:border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Next <ChevronRight aria-hidden className="size-4" />
            </button>
          </div>
      </div>
    </figure>
  );
}
