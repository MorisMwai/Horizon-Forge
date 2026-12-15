"use client";

import { useEffect, useRef } from "react";

/**
 * A simple vertical flow diagram drawn from theme tokens. It draws in once, the first time it
 * scrolls into view, and is fully static under prefers-reduced-motion (the motion-safe variants
 * below do nothing there, and the global reduced-motion rule sets durations to zero).
 */
export function FlowDiagram({ steps, label }: { steps: string[]; label: string }) {
  const ref = useRef<HTMLOListElement>(null);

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

  return (
    <figure className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <figcaption className="mb-5 font-mono text-label uppercase text-muted-foreground">{label}</figcaption>
      <ol ref={ref} data-drawn="false" className="group/flow">
        {steps.map((step, i) => (
          <li key={step} className="relative pb-6 pl-10 last:pb-0">
            {i < steps.length - 1 ? (
              <span
                aria-hidden
                style={{ transitionDelay: `${i * 120 + 80}ms` }}
                className="absolute left-[11px] top-7 h-[calc(100%-1.5rem)] w-px origin-top bg-flow-line motion-safe:scale-y-0 motion-safe:transition-transform motion-safe:duration-slow motion-safe:ease-out motion-safe:group-data-[drawn=true]/flow:scale-y-100"
              />
            ) : null}
            <span
              aria-hidden
              style={{ transitionDelay: `${i * 120}ms` }}
              className="absolute left-0 top-0.5 flex size-6 items-center justify-center rounded-full border border-flow-node-border bg-flow-node font-mono text-[0.7rem] text-flow-label motion-safe:opacity-0 motion-safe:transition-opacity motion-safe:duration-base motion-safe:group-data-[drawn=true]/flow:opacity-100 group-last/flow:border-flow-highlight"
            >
              {i + 1}
            </span>
            <span
              style={{ transitionDelay: `${i * 120}ms` }}
              className="block rounded-md border border-flow-node-border bg-flow-node px-3 py-2 text-small text-flow-label motion-safe:translate-y-1 motion-safe:opacity-0 motion-safe:transition motion-safe:duration-base motion-safe:ease-out motion-safe:group-data-[drawn=true]/flow:translate-y-0 motion-safe:group-data-[drawn=true]/flow:opacity-100"
            >
              {step}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
