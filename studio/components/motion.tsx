"use client";

import { useEffect, type ReactNode } from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";
import Lenis from "lenis";

/** Smooth scrolling and one motion setting for the whole page. */
export function Motion({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    let frame = requestAnimationFrame(function loop(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(loop);
    });
    const onClick = (event: MouseEvent) => {
      const href = (event.target as HTMLElement).closest('a[href^="#"]')?.getAttribute("href");
      const target = href && href.length > 1 ? document.querySelector<HTMLElement>(href) : null;
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target); // honours scroll-margin-top
      // Keep what a normal link does: the address changes and Tab carries on from the section.
      if (location.hash !== href) history.pushState(null, "", href);
      target.tabIndex = -1;
      target.style.outline = "none";
      target.focus({ preventScroll: true });
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, [reduced]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
