"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * The site's one character: a small round robot holding a checked document (automation that
 * checks its own work). Decorative, so it is hidden from assistive tech and never takes focus.
 *
 * Moods: awake (eyes follow the mouse), happy (after a poke), surprised (while dragged),
 * sleepy (after 8 s without scrolling or pointer movement; any scroll wakes it).
 * Drag it anywhere and it springs back. Two placements:
 * - "rail": rides the scroll trace in the left margin (1280 px and up, CSS scroll timelines).
 * - "peek": everywhere else, it hides while you scroll and peeks in from the left edge when you
 *   stop. A tap brings it fully out for a moment.
 * Hidden entirely under reduced motion (see `.robot-*` in app/globals.css).
 */

type Mood = "awake" | "happy" | "surprised" | "sleepy";
type Placement = "rail" | "peek";
type PeekState = "hidden" | "peek" | "out";

const SLEEP_MS = 8000;
const PEEK_AFTER_MS = 1200;
const OUT_MS = 2600;
const DRAG_THRESHOLD = 4;

export function Robot({ placement }: { placement: Placement }) {
  const [mood, setMood] = useState<Mood>("awake");
  const [look, setLook] = useState<[number, number]>([0, 0]);
  const [offset, setOffset] = useState<[number, number]>([0, 0]);
  const [snapping, setSnapping] = useState(false);
  const [pokes, setPokes] = useState(0);
  const [peek, setPeek] = useState<PeekState>("hidden");
  // The peek sits over the bottom-left of the screen, where the footer's links are; it stays
  // tucked away while the footer is on screen.
  const [footerInView, setFooterInView] = useState(false);

  const root = useRef<HTMLDivElement>(null);
  const sleepTimer = useRef<number | undefined>(undefined);
  const peekTimer = useRef<number | undefined>(undefined);
  const outTimer = useRef<number | undefined>(undefined);
  const moodTimer = useRef<number | undefined>(undefined);
  const drag = useRef<{ x: number; y: number; moved: boolean; id: number } | null>(null);

  const wake = useCallback(() => {
    setMood((m) => (m === "sleepy" ? "awake" : m));
    window.clearTimeout(sleepTimer.current);
    sleepTimer.current = window.setTimeout(() => setMood("sleepy"), SLEEP_MS);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      wake();
      if (placement !== "peek") return;
      window.clearTimeout(peekTimer.current);
      window.clearTimeout(outTimer.current);
      setPeek("hidden");
      peekTimer.current = window.setTimeout(() => {
        if (window.scrollY > 240) setPeek("peek");
      }, PEEK_AFTER_MS);
    };
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      wake();
      if (e.pointerType !== "mouse" || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const box = root.current?.getBoundingClientRect();
        if (!box) return;
        const dx = e.clientX - (box.left + box.width / 2);
        const dy = e.clientY - (box.top + box.height / 2);
        const len = Math.hypot(dx, dy) || 1;
        setLook([(dx / len) * 1.8, (dy / len) * 1.4]);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("keydown", wake);
    sleepTimer.current = window.setTimeout(() => setMood("sleepy"), SLEEP_MS);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("keydown", wake);
      cancelAnimationFrame(frame);
      [sleepTimer, peekTimer, outTimer, moodTimer].forEach((t) => window.clearTimeout(t.current));
    };
  }, [placement, wake]);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (placement !== "peek" || !footer || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => setFooterInView(entries.some((e) => e.isIntersecting)));
    io.observe(footer);
    return () => io.disconnect();
  }, [placement]);

  const poke = () => {
    wake();
    setPokes((n) => n + 1);
    setMood("happy");
    window.clearTimeout(moodTimer.current);
    moodTimer.current = window.setTimeout(() => setMood("awake"), 1100);
    if (placement === "peek") {
      setPeek("out");
      window.clearTimeout(outTimer.current);
      outTimer.current = window.setTimeout(() => setPeek("peek"), OUT_MS);
    }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX - offset[0], y: e.clientY - offset[1], moved: false, id: e.pointerId };
    setSnapping(false);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const nx = e.clientX - d.x;
    const ny = e.clientY - d.y;
    if (!d.moved && Math.hypot(nx, ny) < DRAG_THRESHOLD) return;
    if (!d.moved) {
      d.moved = true;
      setMood("surprised");
      window.clearTimeout(outTimer.current);
    }
    setOffset([nx, ny]);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (d.moved) {
      setSnapping(true);
      setOffset([0, 0]);
      setMood("happy");
      window.clearTimeout(moodTimer.current);
      moodTimer.current = window.setTimeout(() => setMood("awake"), 900);
      if (placement === "peek") {
        window.clearTimeout(outTimer.current);
        outTimer.current = window.setTimeout(() => setPeek("peek"), OUT_MS);
      }
      wake();
    } else {
      poke();
    }
  };

  // "surprised" only happens mid-drag, so it doubles as the dragging flag.
  const dragging = mood === "surprised";
  const body = (
    <div
      ref={root}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className={`pointer-events-auto touch-none select-none ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
      style={{
        transform: `translate(${offset[0]}px, ${offset[1]}px)`,
        transition: snapping ? "transform 480ms cubic-bezier(0.34, 1.56, 0.64, 1)" : "none",
      }}
    >
      <div key={pokes} className={pokes ? "robot-poke" : undefined}>
        <RobotFigure mood={mood} look={mood === "awake" ? look : [0, 0]} wave={pokes > 0 && mood === "happy"} />
      </div>
    </div>
  );

  if (placement === "rail") return <div aria-hidden className="robot-rail">{body}</div>;

  const peekTransform = {
    hidden: "translateX(-115%) rotate(0deg)",
    peek: "translateX(-42%) rotate(14deg)",
    out: "translateX(18%) rotate(0deg)",
  }[footerInView ? "hidden" : peek];
  return (
    <div
      aria-hidden
      className="robot-peek pointer-events-none fixed bottom-[18vh] left-0 z-30 w-16"
      style={{ transform: peekTransform, transition: "transform 360ms cubic-bezier(0.34, 1.4, 0.64, 1)" }}
    >
      {body}
    </div>
  );
}

/** The drawing: a round body in the primary color, a screen face, an antenna tip in the secondary color and a checked document. */
function RobotFigure({ mood, look, wave }: { mood: Mood; look: [number, number]; wave: boolean }) {
  const [lx, ly] = look;
  return (
    <svg viewBox="0 0 64 76" className="block h-auto w-full overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* Antenna */}
      <path d="M32 18 V9" strokeWidth={2.5} className="stroke-flow-node-border" />
      <circle cx="32" cy="7" r="3.6" className="fill-robot-accent" />
      {/* Legs */}
      <path d="M25 60 V68 M39 60 V68" strokeWidth={4} className="stroke-flow-node-border" />
      <ellipse cx="23.5" cy="70" rx="5" ry="3" className="fill-flow-node-border" />
      <ellipse cx="40.5" cy="70" rx="5" ry="3" className="fill-flow-node-border" />
      {/* Left arm */}
      <path d="M12 42 C5 44 4 52 7 56" strokeWidth={4} className="stroke-primary" />
      <circle cx="7.5" cy="57.5" r="3.2" className="fill-primary" />
      {/* Ears */}
      <rect x="6" y="31" width="7" height="12" rx="3.5" className="fill-flow-node-border" />
      <rect x="51" y="31" width="7" height="12" rx="3.5" className="fill-flow-node-border" />
      {/* Body */}
      <circle cx="32" cy="38" r="22" className="fill-primary" />
      <path d="M13 46 A22 22 0 0 0 51 46 A26 18 0 0 1 13 46 Z" className="fill-foreground" fillOpacity={0.14} />
      {/* Screen face */}
      <rect x="16" y="25" width="32" height="20" rx="10" className="fill-background" />
      <Eyes mood={mood} lx={lx} ly={ly} />
      {/* Cheeks */}
      <circle cx="18.5" cy="48.5" r="2.2" className="fill-robot-accent" fillOpacity={0.75} />
      <circle cx="45.5" cy="48.5" r="2.2" className="fill-robot-accent" fillOpacity={0.75} />
      {/* Right arm holding a checked document */}
      <g className={wave ? "robot-wave" : undefined} style={{ transformOrigin: "52px 42px", transformBox: "view-box" }}>
        <path d="M52 42 C58 42 60 46 59 50" strokeWidth={4} className="stroke-primary" />
        <rect x="52" y="47" width="13" height="16" rx="2" strokeWidth={1.8} className="fill-background stroke-flow-node-border" />
        <path d="M55 55 L57.5 57.5 L62 52.5" strokeWidth={2} className="stroke-flow-highlight" />
      </g>
      {/* Sleep */}
      <g className="font-mono" style={{ opacity: mood === "sleepy" ? 1 : 0, transition: "opacity 400ms" }}>
        <text x="50" y="18" fontSize="9" className="fill-muted-foreground">z</text>
        <text x="56" y="10" fontSize="7" className="fill-muted-foreground">z</text>
      </g>
    </svg>
  );
}

function Eyes({ mood, lx, ly }: { mood: Mood; lx: number; ly: number }) {
  const eye = "fill-primary";
  const line = "stroke-primary";
  if (mood === "sleepy") {
    return <path d="M22 36 Q26 38.5 30 36 M34 36 Q38 38.5 42 36" strokeWidth={2.4} className={line} />;
  }
  if (mood === "happy") {
    return <path d="M22 37 Q26 31.5 30 37 M34 37 Q38 31.5 42 37" strokeWidth={2.6} className={line} />;
  }
  if (mood === "surprised") {
    return (
      <g>
        <circle cx="26" cy="35" r="4.6" strokeWidth={2} className={line} />
        <circle cx="38" cy="35" r="4.6" strokeWidth={2} className={line} />
        <circle cx="26" cy="35" r="1.6" className={eye} />
        <circle cx="38" cy="35" r="1.6" className={eye} />
      </g>
    );
  }
  return (
    <g style={{ transform: `translate(${lx}px, ${ly}px)`, transition: "transform 120ms ease-out" }}>
      <rect x="23" y="30.5" width="6" height="9" rx="3" className={eye} />
      <rect x="35" y="30.5" width="6" height="9" rx="3" className={eye} />
      <circle cx="27.4" cy="32.8" r="1.1" className="fill-background" />
      <circle cx="39.4" cy="32.8" r="1.1" className="fill-background" />
    </g>
  );
}
