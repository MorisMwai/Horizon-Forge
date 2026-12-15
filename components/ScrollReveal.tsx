"use client";

import { useEffect } from "react";

/**
 * Fades sections in once (opacity plus an 8px rise) as they scroll into view.
 * Content is visible by default: only sections that start below the fold get the pending class,
 * nothing happens under prefers-reduced-motion, and nothing re-hides once revealed.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>("main section:not(#top)")).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    if (targets.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("reveal-in");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    for (const el of targets) {
      el.classList.add("reveal-pending");
      io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  return null;
}
