"use client";

import { useEffect } from "react";

/** Elements that settle in one after another inside a revealed section. */
const ITEMS = "h2, h3, h4, p, li, figure, .marquee-viewport, [data-reveal-item]";
/** Never staggered: tiles inside the moving rows (the row moves as one) and pieces of an item. */
const SKIP = ".marquee-viewport *";
/**
 * When each item starts, by its position in the section. The gaps shrink (80, 70, 60 ... ms), so
 * the group arrives as one wave instead of ticking in at a fixed beat. Items past the last entry
 * arrive with it.
 */
const DELAYS_MS = [0, 80, 150, 210, 260, 300, 330, 350];
const DURATION_MS = 600;

/**
 * Sections below the fold settle into place once as they scroll into view: their headings, text,
 * cards and figures rise 16px and fade in, one after another (gaps shrinking from 80 ms, capped).
 * Content is visible by default: only sections that start below the fold are touched, nothing
 * happens under prefers-reduced-motion, nothing re-hides, and the classes come off when it ends.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section:not(#top)")).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    if (sections.length === 0) return;

    const itemsOf = new Map<HTMLElement, HTMLElement[]>();
    for (const section of sections) {
      const all = Array.from(section.querySelectorAll<HTMLElement>(ITEMS)).filter((el) => !el.matches(SKIP));
      // Keep only the outermost item, so a card and the text inside it don't both move.
      const items = all.filter((el) => !all.some((other) => other !== el && other.contains(el)));
      items.forEach((el, index) => {
        el.style.setProperty("--reveal-delay", `${DELAYS_MS[Math.min(index, DELAYS_MS.length - 1)]}ms`);
        el.classList.add("reveal-item");
      });
      itemsOf.set(section, items);
      section.classList.add("reveal-pending");
    }

    const timers: number[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const section = entry.target as HTMLElement;
          section.classList.add("reveal-in");
          io.unobserve(section);
          // Hand the elements back to their own transitions (hover lift and so on) once settled.
          timers.push(
            window.setTimeout(() => {
              section.classList.remove("reveal-pending", "reveal-in");
              for (const el of itemsOf.get(section) ?? []) {
                el.classList.remove("reveal-item");
                el.style.removeProperty("--reveal-delay");
              }
            }, DURATION_MS + DELAYS_MS[DELAYS_MS.length - 1] + 100),
          );
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    for (const section of sections) io.observe(section);
    return () => {
      io.disconnect();
      timers.forEach(window.clearTimeout);
    };
  }, []);

  return null;
}
