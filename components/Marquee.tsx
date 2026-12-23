"use client";

import { useRef, type ReactNode } from "react";
import { useRestOffScreen } from "@/hooks/useRestOffScreen";

type MarqueeProps = {
  children: ReactNode;
  className?: string;
  /** Layout of one copy of the content. Repeat its gap as end padding (gap-6 pr-6), or the loop shows a seam. */
  copyClassName: string;
};

/**
 * Endless strip that rests while it is off screen (.gn-marquee in globals.css). The second copy only
 * closes the loop, so it is hidden from screen readers.
 */
export function Marquee({ children, className = "", copyClassName }: MarqueeProps) {
  const strip = useRef<HTMLDivElement>(null);
  useRestOffScreen(strip);

  return (
    <div ref={strip} className={`gn-marquee no-scrollbar overflow-hidden ${className}`}>
      <div className="gn-marquee-track flex w-max">
        <div className={`flex shrink-0 ${copyClassName}`}>{children}</div>
        <div aria-hidden="true" className={`flex shrink-0 ${copyClassName}`}>{children}</div>
      </div>
    </div>
  );
}
