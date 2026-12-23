"use client";

import { useLayoutEffect, useRef } from "react";
import { curtainDelay, isOnScreen, useCameWithPage } from "@/lib/curtain";

// A leading number, with commas allowed: "150+", "6,000+", "48 Min". Words ("Custom") and clock
// times ("11:00 AM to 7:00 PM") have nothing to count and stay as they are.
const COUNTABLE = /^([\d,]+)(?![\d:])(.*)$/;

const DURATION_MS = 1300;
/** The stats sit low on the first screen: the loading screen's edge passes them about this long after it starts to lift. */
const EDGE_MS = 120;

type CountUpValueProps = {
  value: string;
  className?: string;
};

/**
 * A figure that counts up once, when it is first seen. The HTML always holds the final value; the
 * script takes it back to zero only while nobody can see it (under the loading screen, below the
 * fold, or before a newly opened page is painted). Reduced motion never counts.
 */
export function CountUpValue({ value, className = "" }: CountUpValueProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const cameWithPage = useCameWithPage();
  const countable = COUNTABLE.test(value);

  useLayoutEffect(() => {
    const node = ref.current;
    const [, digits, rest] = value.match(COUNTABLE) ?? [];
    if (!node || !digits || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (cameWithPage && isOnScreen(node) && curtainDelay() === 0) return;

    const target = Number(digits.replaceAll(",", ""));
    const show = (count: number) => {
      node.textContent = `${digits.includes(",") ? count.toLocaleString("en-US") : count}${rest}`;
    };

    let frame = 0;
    const watcher = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        watcher.disconnect();
        const wait = curtainDelay();
        const start = performance.now() + (wait && wait + EDGE_MS);
        const tick = (now: number) => {
          const progress = Math.min(Math.max(0, now - start) / DURATION_MS, 1);
          show(Math.round(target * (1 - (1 - progress) ** 3)));
          if (progress < 1) frame = requestAnimationFrame(tick);
          else node.textContent = value;
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 1 },
    );
    show(0);
    watcher.observe(node);

    return () => {
      watcher.disconnect();
      cancelAnimationFrame(frame);
      node.textContent = value;
    };
  }, [value, cameWithPage]);

  // Tabular numerals: digits keep one width, so the figure does not jitter while it counts.
  return (
    <span ref={ref} className={countable ? `tabular-nums ${className}` : className}>
      {value}
    </span>
  );
}
