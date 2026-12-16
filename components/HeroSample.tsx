"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Play, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { HeroSampleNarrow, HeroSampleWide } from "@/components/sketches/StudySketches";
import { useHydrated } from "@/lib/use-hydrated";

/**
 * Hero "Run a sample": five queued items pass a bot and an AI classify step; four are processed
 * and one is sent to a person. Illustration only.
 *
 * - Server HTML and no-JS: the static final state, no button.
 * - Reduced motion: the same static final state, no button.
 * - Otherwise a button replays the run on click only: one 300 ms transform per hop,
 *   a hop every 380 ms, about 3 s in total. No autoplay, no loop.
 * - Screen readers get the SVG's label, a hidden ordered list of the steps, and one
 *   live-region message when a run ends.
 */

const ITEMS = 5;
/** The third item is the one the classify step sends to a person. */
const PERSON = 2;
const STEP_MS = 380;
/** Item i leaves the queue on tick i + 1 and lands on tick i + 3. */
const LAST_TICK = ITEMS - 1 + 3;

type Point = [number, number];
type Geometry = {
  queue: (i: number) => Point;
  bot: Point;
  classify: Point;
  processed: (k: number) => Point;
  person: Point;
};

// Token top-left corners, in each drawing's own units (see HeroSampleWide and HeroSampleNarrow).
const wide: Geometry = {
  queue: (i) => [40, 23 + i * 30],
  bot: [142, 87],
  classify: [250, 87],
  processed: (k) => [354 + k * 22, 56],
  person: [354, 136],
};
const narrow: Geometry = {
  queue: (i) => [44 + i * 54, 15],
  bot: [152, 87],
  classify: [152, 179],
  processed: (k) => [20 + k * 22, 294],
  person: [178, 294],
};

const stageOf = (i: number, tick: number | null) => (tick === null ? 3 : Math.max(0, Math.min(3, tick - i)));

function position(g: Geometry, i: number, stage: number): Point {
  if (stage === 0) return g.queue(i);
  if (stage === 1) return g.bot;
  if (stage === 2) return g.classify;
  return i === PERSON ? g.person : g.processed(i < PERSON ? i : i - 1);
}

function Tokens({ g, tick, instant }: { g: Geometry; tick: number | null; instant: boolean }) {
  return (
    <g aria-hidden>
      {Array.from({ length: ITEMS }, (_, i) => {
        const stage = stageOf(i, tick);
        const [x, y] = position(g, i, stage);
        const flagged = i === PERSON && stage >= 2;
        return (
          <g
            key={i}
            style={{
              transform: `translate(${x}px, ${y}px)`,
              transition: instant ? "none" : "transform 300ms var(--ease-out)",
            }}
          >
            <rect width={16} height={14} rx={2} className="fill-flow-line stroke-flow-line" />
            <rect
              width={16}
              height={14}
              rx={2}
              className="fill-flow-highlight stroke-flow-highlight"
              style={{ opacity: flagged ? 1 : 0, transition: instant ? "none" : "opacity 200ms var(--ease-out)" }}
            />
          </g>
        );
      })}
    </g>
  );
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
  "Five items wait in a queue.",
  "A bot picks up each item.",
  "An AI step classifies each item.",
  "Four items are processed automatically.",
  "One item is sent to a person to check.",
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
            setMessage("Sample run finished: 4 processed, 1 sent to a person.");
          }
        }, STEP_MS);
      }),
    );
  };

  let processed = 0;
  let toPerson = 0;
  for (let i = 0; i < ITEMS; i++) {
    if (stageOf(i, tick) === 3) {
      if (i === PERSON) toPerson += 1;
      else processed += 1;
    }
  }

  return (
    <figure className="mt-10 w-full max-w-xl rounded-lg border border-border bg-card p-3 text-card-foreground sm:p-4">
      <div className="md:hidden">
        <HeroSampleNarrow layer={<Tokens g={narrow} tick={tick} instant={instant} />} />
      </div>
      <div className="hidden md:block">
        <HeroSampleWide layer={<Tokens g={wide} tick={tick} instant={instant} />} />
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
            {processed} processed, {toPerson} sent to a person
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
