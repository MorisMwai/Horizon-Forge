"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";

import { LifecycleSketch } from "@/components/sketches/StudySketches";

type Stage = { id: string; name: string; decision: string; pitfall: string };

/**
 * How I work: six lifecycle stages as tiles, linked to the lifecycle sketch and a progress track.
 *
 * Hovering a tile (precise pointers only) previews its stage; a click, tap or Enter pins it, and
 * a second press unpins. The sketch lights the stage, marks the ones before it as passed, and the
 * track fills up to it. Without JavaScript the tiles and sketch render statically and the track is
 * hidden. Transitions are color, opacity and transform only, and stop under reduced motion.
 */
export function HowIWork({ stages }: { stages: Stage[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const [pinned, setPinned] = useState<number | null>(null);
  const active = hover ?? pinned;
  const total = stages.length;
  const fine = (e: React.PointerEvent) => e.pointerType === "mouse" || e.pointerType === "pen";

  return (
    <>
      <div className="mt-8 hidden max-w-3xl md:block">
        <LifecycleSketch decorative stages={stages.map((s) => s.name)} active={active} />
      </div>

      {/* Progress through one pass of the loop. Hidden without JS, where nothing can select a stage. */}
      <div className="mt-6 max-w-3xl no-js:hidden">
        <div className="flex items-center gap-1.5" aria-hidden>
          {stages.map((s, i) => (
            <span key={s.id} className="h-1.5 flex-1 overflow-hidden rounded-full bg-border">
              <span
                className="block h-full origin-left rounded-full bg-flow-highlight motion-safe:transition-transform motion-safe:duration-base"
                style={{
                  transform: `scaleX(${active !== null && i <= active ? 1 : 0})`,
                  transitionDelay: active !== null && i <= active ? `${i * 30}ms` : "0ms",
                }}
              />
            </span>
          ))}
          <RefreshCw
            className={`ml-1 size-4 shrink-0 motion-safe:transition-[color,transform] motion-safe:duration-base ${
              active === total - 1 ? "rotate-180 text-primary" : "text-muted-foreground"
            }`}
          />
        </div>
        <p aria-live="polite" className="mt-2 min-h-[1.5em] font-mono text-label text-muted-foreground">
          {active === null ? (
            "Point at or select a stage to follow one pass of the loop."
          ) : (
            <>
              <span className="text-primary">
                Stage {active + 1} of {total}
              </span>{" "}
              · {stages[active].name}
              {active === total - 1 ? " · then back to Understand for the next increment" : ""}
            </>
          )}
        </p>
      </div>

      <ol aria-labelledby="how-heading" className="mt-6 grid gap-0 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
        {stages.map((s, i) => {
          const on = active === i;
          const passed = active !== null && i < active;
          return (
            <li
              key={s.id}
              onPointerEnter={(e) => fine(e) && setHover(i)}
              onPointerLeave={(e) => fine(e) && setHover(null)}
              style={{ ["--lift" as string]: 1.015 }}
              className={`lift group relative pb-8 pl-10 max-md:last:pb-0 md:rounded-lg md:border md:bg-card md:p-5 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring motion-safe:transition-[border-color,background-color] motion-safe:duration-base ${
                on ? "md:border-primary md:bg-primary/5" : "md:border-border"
              }`}
            >
              {/* Phone timeline rail and stage node, filled up to the active stage. */}
              <span
                aria-hidden
                className={`absolute left-[0.6875rem] top-7 h-full w-0.5 group-last:hidden md:hidden motion-safe:transition-colors motion-safe:duration-base ${
                  passed ? "bg-flow-highlight" : "bg-border"
                }`}
              />
              <span
                aria-hidden
                className={`absolute left-0 top-0.5 flex size-6 items-center justify-center rounded-full border-2 bg-background font-mono text-[0.625rem] md:hidden motion-safe:transition-colors motion-safe:duration-base ${
                  on || passed ? "border-flow-highlight text-primary" : "border-flow-node-border text-muted-foreground"
                }`}
              >
                {i + 1}
              </span>

              {/* The button covers the whole tile through its ::after, so the tile is one target. */}
              <button
                type="button"
                aria-pressed={pinned === i}
                onClick={() => setPinned((p) => (p === i ? null : i))}
                className="block text-left font-mono text-label uppercase text-muted-foreground focus-visible:outline-none after:absolute after:inset-0 after:content-['']"
              >
                <span className="text-primary">{String(i + 1).padStart(2, "0")}</span> {s.name}
              </button>
              <p className="mt-2 text-body text-foreground">{s.decision}</p>
              <p className="mt-3 flex items-start gap-2 text-small text-muted-foreground">
                <span
                  aria-hidden
                  className={`mt-[0.6rem] h-[3px] w-5 shrink-0 origin-left rounded-full bg-flow-highlight motion-safe:transition-transform motion-safe:duration-base ${
                    on ? "scale-x-100" : "scale-x-[0.6]"
                  }`}
                />
                <span>
                  <span className="font-medium text-foreground">Pitfall stopped:</span> {s.pitfall}
                </span>
              </p>
            </li>
          );
        })}
      </ol>
    </>
  );
}
