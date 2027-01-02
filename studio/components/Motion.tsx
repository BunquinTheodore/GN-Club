"use client";

import { useEffect } from "react";

/** What pops in as it is scrolled to. Neighbours in one list arrive one after the other. */
const TARGETS = [
  "main section h2",
  "#work li",
  "#services details",
  'section[aria-labelledby="seen-title"] li',
  'section[aria-labelledby="why-title"] li',
  "#team li",
  "#contact form",
].join(",");

const STAGGER_MS = 70;
const MAX_STAGGERED = 6;

/**
 * Only what starts below the screen is hidden, and only by script, so nothing on screen blinks and the page reads
 * without script.
 */
export function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const waiting = [...document.querySelectorAll<HTMLElement>(TARGETS)].filter(
      (element) => element.getBoundingClientRect().top > innerHeight,
    );
    const watching = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        const element = target as HTMLElement;
        watching.unobserve(element);
        element.style.opacity = "";
        const place = [...(element.parentElement?.children ?? [])].indexOf(element);
        // translate, scale and rotate compose with the transforms the styles already use.
        element.animate(
          [
            { opacity: 0, translate: "0 48px", scale: 0.9, rotate: place % 2 ? "3deg" : "-3deg" },
            { opacity: 1, translate: "0 0", scale: 1, rotate: "0deg" },
          ],
          {
            duration: 620,
            delay: (place % MAX_STAGGERED) * STAGGER_MS,
            easing: "cubic-bezier(0.2, 1.4, 0.35, 1)",
            fill: "backwards",
          },
        );
      }
    });
    for (const element of waiting) {
      element.style.opacity = "0";
      watching.observe(element);
    }
    return () => {
      watching.disconnect();
      for (const element of waiting) element.style.opacity = "";
    };
  }, []);

  return null;
}
