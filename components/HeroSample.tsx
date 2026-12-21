"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Play, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  FLAGGED,
  HeroSampleNarrow,
  HeroSampleWide,
  pipelineNarrow,
  pipelineWide,
  validateSlot,
  type PipelineGeometry,
  type Point,
} from "@/components/sketches/StudySketches";
import { useHydrated } from "@/lib/use-hydrated";

/**
 * Hero "Run a sample": five files are digitized, classified, extracted and exported. File 2 has a
 * low-confidence class and file 4 a low-confidence field; each goes to a person to validate, then
 * carries on. Illustration only.
 *
 * - Server HTML and no-JS: the static final state, no button.
 * - Reduced motion: the same static final state, no button.
 * - Otherwise a button replays the run on click only: one 340 ms transform per hop, a hop every
 *   380 ms, about 3.4 s in total. No autoplay, no loop. Hops ease in and out (they travel from one
 *   stage to the next on screen), so each file visibly leaves one box and lands in the next instead
 *   of jumping and then creeping.
 * - Screen readers get the SVG's label, a hidden ordered list of the steps, and one
 *   live-region message when a run ends.
 */

const ITEMS = 5;
const STEP_MS = 380;
/** Each hop nearly fills its tick, leaving a short rest in the box before the next one. */
const HOP_MS = 340;

/** Every position a file visits, in order. File i starts moving on tick i + 1. */
function route(g: PipelineGeometry, i: number): Point[] {
  const r: Point[] = [g.queue(i), g.lane(g.digitize, i), g.lane(g.classify, i)];
  if (i === FLAGGED[0]) r.push(validateSlot(g.loops.classify.validate));
  r.push(g.lane(g.extract, i));
  if (i === FLAGGED[1]) r.push(validateSlot(g.loops.extract.validate));
  r.push(g.lane(g.export, i));
  return r;
}
const hops = (i: number) => route(pipelineWide, i).length - 1;
const LAST_TICK = Math.max(...Array.from({ length: ITEMS }, (_, i) => i + hops(i)));

/** How far along its route file i is at `tick`; null means the run has finished (or never ran). */
const stepOf = (i: number, tick: number | null) => (tick === null ? hops(i) : Math.max(0, Math.min(hops(i), tick - i)));

function Tokens({ g, tick, instant }: { g: PipelineGeometry; tick: number | null; instant: boolean }) {
  return (
    <g aria-hidden>
      {Array.from({ length: ITEMS }, (_, i) => {
        const r = route(g, i);
        const step = stepOf(i, tick);
        const [x, y] = r[step];
        // Secondary color from the moment a person picks the file up, through export.
        const validatedAt = r.findIndex((p) => isValidate(g, p));
        const checked = validatedAt > 0 && step >= validatedAt;
        return (
          <g
            key={i}
            style={{
              transform: `translate(${x}px, ${y}px)`,
              transition: instant ? "none" : `transform ${HOP_MS}ms var(--ease-in-out)`,
            }}
          >
            <rect width={14} height={14} rx={2} className="fill-flow-line stroke-flow-line" />
            <rect
              width={14}
              height={14}
              rx={2}
              className="fill-flow-human stroke-flow-human"
              style={{ opacity: checked ? 1 : 0, transition: instant ? "none" : "opacity 200ms var(--ease-out)" }}
            />
          </g>
        );
      })}
    </g>
  );
}

function isValidate(g: PipelineGeometry, p: Point) {
  return [g.loops.classify.validate, g.loops.extract.validate].some((b) => {
    const [x, y] = validateSlot(b);
    return p[0] === x && p[1] === y;
  });
}

const reducedQuery = "(prefers-reduced-motion: reduce)";
function subscribeReduced(onChange: () => void) {
  const m = window.matchMedia(reducedQuery);
  m.addEventListener("change", onChange);
  return () => m.removeEventListener("change", onChange);
}
/** True when motion is allowed. False on the server, so the server HTML never has a button. */
function useMotionAllowed(): boolean {
  return useSyncExternalStore(
    subscribeReduced,
    () => !window.matchMedia(reducedQuery).matches,
    () => false,
  );
}

const steps = [
  "Five files wait in a queue.",
  "Each file is digitized into machine-readable text.",
  "Each file is classified. One has a low-confidence class, so a person validates it.",
  "Fields are extracted. One file has a low-confidence field, so a person validates it.",
  "Validated results train the classifier and the extractor.",
  "All five files are exported. Two were checked by a person.",
];

export function HeroSample() {
  const hydrated = useHydrated();
  const motionAllowed = useMotionAllowed();
  const [tick, setTick] = useState<number | null>(null);
  const [instant, setInstant] = useState(false);
  const [ran, setRan] = useState(false);
  const [message, setMessage] = useState("");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearInterval(timer.current), []);

  const running = tick !== null && tick < LAST_TICK;

  const run = () => {
    if (running) return;
    window.clearInterval(timer.current);
    setMessage("");
    // Jump every token back to the queue without a transition, then play.
    setInstant(true);
    setTick(0);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setInstant(false);
        let t = 0;
        timer.current = window.setInterval(() => {
          t += 1;
          setTick(t);
          if (t >= LAST_TICK) {
            window.clearInterval(timer.current);
            setRan(true);
            setMessage("Sample run finished: 5 exported, 2 checked by a person.");
          }
        }, STEP_MS);
      }),
    );
  };

  let exported = 0;
  let checked = 0;
  for (let i = 0; i < ITEMS; i++) {
    if (stepOf(i, tick) === hops(i)) {
      exported += 1;
      if ((FLAGGED as readonly number[]).includes(i)) checked += 1;
    }
  }

  return (
    <figure className="w-full rounded-lg border border-border bg-card p-3 text-card-foreground sm:p-4">
      <div className="md:hidden">
        <HeroSampleNarrow layer={<Tokens g={pipelineNarrow} tick={tick} instant={instant} />} />
      </div>
      <div className="hidden md:block">
        <HeroSampleWide layer={<Tokens g={pipelineWide} tick={tick} instant={instant} />} />
      </div>

      <ol className="sr-only">
        {steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <p role="status" className="sr-only">
        {message}
      </p>

      <figcaption className="mt-3 flex min-h-11 flex-wrap items-center justify-between gap-3">
        <span className="text-small text-foreground">
          <span aria-hidden={running || undefined}>
            {exported} exported, {checked} checked by a person
          </span>
          <span className="block font-mono text-label text-muted-foreground">Illustration, not live data</span>
        </span>
        {hydrated && motionAllowed ? (
          <Button type="button" variant="outline" className="min-h-11" onClick={run} aria-disabled={running || undefined}>
            {ran ? <RotateCcw aria-hidden /> : <Play aria-hidden />}
            {ran ? "Replay" : "Run a sample"}
          </Button>
        ) : null}
      </figcaption>
    </figure>
  );
}
