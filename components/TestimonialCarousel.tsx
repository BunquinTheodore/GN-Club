"use client";

import { useRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Swipeable row of quotes for phones. The swipe is the browser's own (scroll snap), so the quotes are
 * in the page's HTML and work without JavaScript. The two buttons go round at either end.
 */
export function TestimonialCarousel({ children, className = "" }: { children: ReactNode; className?: string }) {
  const row = useRef<HTMLUListElement>(null);

  function turn(direction: 1 | -1) {
    const node = row.current;
    if (!node?.firstElementChild) return;
    const slide = node.firstElementChild.clientWidth;
    const end = node.scrollWidth - node.clientWidth;
    const wanted = node.scrollLeft + direction * slide;
    const left = wanted > end + slide / 2 ? 0 : wanted < -slide / 2 ? end : wanted;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollTo({ left, behavior: still ? "auto" : "smooth" });
  }

  return (
    <div role="group" aria-roledescription="carousel" className={className}>
      <ul ref={row} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain">
        {children}
      </ul>
      <div className="mt-6 flex justify-center gap-3">
        <TurnButton label="Previous slide" onClick={() => turn(-1)}>
          <ChevronLeft className="size-4" aria-hidden />
        </TurnButton>
        <TurnButton label="Next slide" onClick={() => turn(1)}>
          <ChevronRight className="size-4" aria-hidden />
        </TurnButton>
      </div>
    </div>
  );
}

function TurnButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex size-11 items-center justify-center rounded-full border border-glass-border text-fog transition-[background-color,scale] duration-150 hover:bg-glass-strong active:scale-95"
    >
      {children}
    </button>
  );
}
