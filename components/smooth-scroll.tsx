"use client";

import { useEffect } from "react";
import Lenis from "lenis";

import "lenis/dist/lenis.css";

/**
 * The live Lenis instance, while one is running.
 *
 * Lenis owns the scroll position, so a component that wants to move the page —
 * the brand lockup scrolling back to the top — has to ask Lenis rather than
 * call `window.scrollTo`, which Lenis would fight and desync. The instance is
 * kept at module scope so any client component can reach it through
 * `scrollToTop` without a context or a prop.
 */
let lenis: InstanceType<typeof Lenis> | null = null;

/**
 * Scrolls the page back to the top.
 *
 * With Lenis running it eases to the top through Lenis; otherwise it falls back
 * to a native scroll, instant when the visitor prefers reduced motion and
 * smooth when they do not. Safe to call before Lenis has mounted.
 */
export function scrollToTop() {
  if (typeof window === "undefined") return;
  if (lenis) {
    lenis.scrollTo(0, { duration: 1 });
    return;
  }
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
}

/**
 * Site-wide smooth scrolling (Lenis). Mounted once in the root layout so every
 * route gets the same eased scroll feel.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const instance = new Lenis({
      autoRaf: true,
      duration: 3,
      // Lenis prevents native anchor clicks unless this is enabled.
      anchors: true,
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      touchMultiplier: 2,
    });
    lenis = instance;

    return () => {
      instance.destroy();
      lenis = null;
    };
  }, []);

  return null;
}

export default SmoothScroll;
