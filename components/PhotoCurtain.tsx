"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { curtainDelay, isOnScreen, useCameWithPage } from "@/lib/curtain";

// Photos seen so far on this visit. They are simply there the next time they come up.
const uncovered = new Set<string>();

/** Share of the frame that has to be on screen before its photo opens. Half a screen is always enough. */
const IN_VIEW = 0.35;

type PhotoCurtainProps = {
  /** Identifies the photo, so each one is only uncovered once. */
  photo: string;
  className?: string;
  children: ReactNode;
};

/**
 * Frame for every photo on the site. A photo arrives the way the loading screen leaves: a thin lime
 * edge draws along the bottom of the frame, then lifts and uncovers the picture, in under half a
 * second (.gn-photo in globals.css). The edge waits for the download, so a slow photo shows a line,
 * never half a picture.
 *
 * The server HTML has no covered state. Only this script covers a photo, and only one that nobody has
 * seen yet, so without JavaScript, with reduced motion and in print every photo is simply there.
 */
export function PhotoCurtain({ photo, className = "", children }: PhotoCurtainProps) {
  const frame = useRef<HTMLDivElement>(null);
  const cameWithPage = useCameWithPage();

  useLayoutEffect(() => {
    const node = frame.current;
    if (!node || uncovered.has(photo) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // The loading screen left before this script arrived, so the photo is already in plain sight.
    if (cameWithPage && isOnScreen(node) && curtainDelay() === 0) {
      uncovered.add(photo);
      return;
    }

    const listeners = new AbortController();
    let inView = false;
    node.dataset.curtain = "down";

    const open = () => delete node.dataset.curtain;
    const lift = () => {
      if (listeners.signal.aborted) return;
      uncovered.add(photo);
      // Under the loading screen nobody sees this one: that curtain uncovers the photo as well.
      if (curtainDelay() > 0) open();
      else node.dataset.curtain = "up";
    };
    const liftWhenReady = () => {
      const img = node.querySelector("img");
      if (!inView || !img?.complete) return;
      // Decoded first, so the edge never uncovers an empty frame.
      img.decode().then(lift, lift);
    };

    const threshold = Math.min(IN_VIEW, window.innerHeight / 2 / Math.max(node.offsetHeight, 1));
    const watcher = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.intersectionRatio >= threshold)) return;
        watcher.disconnect();
        inView = true;
        node.dataset.curtain = "line";
        liftWhenReady();
      },
      { threshold },
    );
    watcher.observe(node);

    // Image events do not bubble, but they do pass through here on the way down.
    const options = { capture: true, signal: listeners.signal };
    node.addEventListener("load", liftWhenReady, options);
    node.addEventListener("error", liftWhenReady, options);
    node.addEventListener("animationend", (e) => e.animationName === "gn-photo-lift" && open(), options);

    return () => {
      watcher.disconnect();
      listeners.abort();
      open();
    };
  }, [photo, cameWithPage]);

  return (
    <div ref={frame} className={`gn-photo absolute inset-0 isolate overflow-hidden bg-ink ${className}`}>
      {children}
    </div>
  );
}
