"use client";

import { useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";

const R = 20; // ring radius inside a 44 px box
const C = 2 * Math.PI * R;

/**
 * Floating back-to-top button with a ring that shows scroll position.
 *
 * - Hidden until the visitor scrolls past the hero (or one screen on pages without one), and
 *   hidden while the footer is in view so it never covers footer links.
 * - One passive scroll listener; the ring and visibility update in requestAnimationFrame and are
 *   written straight to the DOM, so scrolling never re-renders React.
 * - Activation scrolls to the top (instantly under reduced motion) and moves focus to the top
 *   of the page.
 * - Without JavaScript it never shows; the footer has a plain "Back to top" link instead.
 */
export function BackToTop() {
  const button = useRef<HTMLButtonElement>(null);
  const ring = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const btn = button.current;
    const arc = ring.current;
    if (!btn || !arc) return;

    let footerVisible = false;
    let frame = 0;

    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      arc.style.strokeDashoffset = String(C * (1 - progress));
      const hero = document.getElementById("top");
      const threshold = hero ? hero.offsetTop + hero.offsetHeight : window.innerHeight;
      btn.dataset.show = String(window.scrollY > threshold - window.innerHeight / 2 && !footerVisible);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const footer = document.querySelector("footer");
    const observer = footer
      ? new IntersectionObserver(([entry]) => {
          footerVisible = entry.isIntersecting;
          schedule();
        })
      : null;
    if (footer && observer) observer.observe(footer);

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" });
    // Focus the top of the page so the next Tab starts from the header.
    const main = document.getElementById("main");
    const target = (document.querySelector("header a[aria-label='Home']") as HTMLElement | null) ?? main;
    target?.focus({ preventScroll: true });
  };

  return (
    <button
      ref={button}
      type="button"
      aria-label="Back to top"
      data-show="false"
      onClick={toTop}
      className="press group fixed z-30 flex size-11 items-center justify-center rounded-full bg-background/90 text-foreground shadow-none backdrop-blur transition-[opacity,transform,visibility] duration-base ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-[show=false]:invisible data-[show=false]:translate-y-2 data-[show=false]:opacity-0 data-[show=true]:visible data-[show=true]:translate-y-0 data-[show=true]:opacity-100"
      style={{
        right: "max(1rem, calc(env(safe-area-inset-right) + 1rem))",
        bottom: "max(1rem, calc(env(safe-area-inset-bottom) + 1rem))",
      }}
    >
      <svg aria-hidden viewBox="0 0 44 44" className="absolute inset-0 size-11 -rotate-90">
        <circle cx="22" cy="22" r={R} fill="none" strokeWidth="2" className="stroke-border" />
        <circle
          ref={ring}
          cx="22"
          cy="22"
          r={R}
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C}
          className="stroke-primary"
        />
      </svg>
      <ArrowUp aria-hidden className="relative size-4 transition-transform duration-fast group-hover:-translate-y-0.5" />
    </button>
  );
}
