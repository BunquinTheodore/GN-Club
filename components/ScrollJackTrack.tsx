"use client";

import {
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { isPageLocked } from "@/lib/scrollLock";

export type ScrollJackPanel = {
  /** Shown as the pagination dot's aria-label — keep it short. */
  label: string;
  content: ReactNode;
};

function emptySubscribe() {
  return () => {};
}

/** True once mounted on the client, false during SSR/first render — avoids a hydration mismatch. */
function useIsMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

/**
 * Keeps a page opened from the preview dialog (see PortfolioDialog) at its top.
 *
 * The dialog locks page scroll while it is open. Where the browser has no scrollbar-gutter, taking that
 * lock off also puts back the scroll position of the page the dialog was opened on, and that happens a
 * moment after the new page is already up: the visitor would land somewhere in the middle of the track.
 *
 * The lock is still in place when the new page mounts, so that is the only case to look out for: wait
 * for it to go, then return to the top once. Every other visit is left alone, so the back button and
 * a reload keep their place.
 */
function useLandOnTop() {
  useLayoutEffect(() => {
    if (!isPageLocked()) return;

    let frame = requestAnimationFrame(function check() {
      if (isPageLocked()) frame = requestAnimationFrame(check);
      else window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(frame);
  }, []);
}

type ScrollJackTrackProps = {
  panels: ScrollJackPanel[];
  className?: string;
  /**
   * Rendered once behind the whole pinned viewport (desktop) or behind the
   * stacked fallback (mobile/reduced-motion), instead of each panel
   * re-rendering its own copy of the hero image at a different opacity.
   * Typically a <PersistentPanelBackground />. Panels layer their own
   * scrim on top of this for text legibility — they no longer own the
   * photo itself.
   */
  background?: ReactNode;
};

/**
 * Pins the viewport and pans a row of full-width panels horizontally as the
 * page scrolls vertically — "scroll down" reads as "pan right". Panels are
 * `overflow-hidden` (not scrollable) by design — an `overflow-y-auto` panel
 * captures the mouse wheel the instant it has even a few px of overflow,
 * which stalls the horizontal pan. Keep each panel's content sized to fit
 * one viewport instead of relying on inner scroll.
 *
 * Falls back to a plain vertical stack on mobile, reduced-motion, or a
 * single panel, so touch scrolling and screen readers never fight a
 * transform-driven track.
 */
export function ScrollJackTrack({ panels, className = "", background }: ScrollJackTrackProps) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const prefersReducedMotion = useReducedMotion();
  const mounted = useIsMounted();

  useLandOnTop();

  const useJack = mounted && isDesktop && !prefersReducedMotion && panels.length > 1;

  if (!useJack) {
    return (
      <div className={`relative flex flex-col ${className}`}>
        {/* Held at one screen while the panels scroll over it. Stretched over the whole stack, the photo
            was magnified until nothing in it could be made out. */}
        {background && (
          <div className="absolute inset-0 z-0">
            <div className="sticky top-0 h-svh">{background}</div>
          </div>
        )}
        <div className="relative z-10 flex flex-col">
          {panels.map((panel, i) => (
            <div key={i} className="w-full">
              {panel.content}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <MotionProvider>
      <Track panels={panels} className={className} background={background} />
    </MotionProvider>
  );
}

// Extra scroll distance appended after the last panel's nominal position,
// in vh. The spring below trails the raw scroll input by design (that's
// what makes it feel smooth) — but with zero slack at the end, the sticky
// pin released at the exact scroll position the spring was still catching
// up to, so a fast scroll left the final panel (typically the gallery)
// visibly mid-pan and cropped, with no way to scroll back to a settled
// view. This buffer gives the spring real time to reach the last panel
// before the pin actually releases.
const END_BUFFER_VH = 45;

function Track({
  panels,
  className,
  background,
}: {
  panels: ScrollJackPanel[];
  className: string;
  background?: ReactNode;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const panelsVh = panels.length * 100;
  const trackVh = panelsVh + END_BUFFER_VH;
  // Fraction of the track's total scroll distance during which the panel
  // position actually advances — the remaining END_BUFFER_VH worth of
  // scroll holds scrollYProgress (and so rawProgress, clamped below) at its
  // max while still pinned, purely to let the spring settle.
  const panelsFraction = panelsVh / trackVh;

  // Vertical scroll of the tall track is the single source of truth —
  // wheel, trackpad, and the browser's own scrollbar all drive
  // scrollYProgress natively. We spring a numeric "panel position"
  // (0..panels.length-1) rather than the CSS percentage string directly,
  // both for a smoother glide (tuned closer to critical damping than the
  // previous heavily-overdamped spring, which lagged noticeably behind
  // fast scroll input) and so each panel can derive its own opacity/scale
  // from that same value below — panels ease in as they approach the
  // active position instead of popping to full opacity the instant the
  // math rounds to "active".
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const rawProgress = useTransform(scrollYProgress, [0, panelsFraction], [0, panels.length - 1]);
  const progress = useSpring(rawProgress, { stiffness: 170, damping: 26, mass: 0.5 });
  const x = useTransform(progress, (v) => `${-v * 100}%`);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const panelProgress = Math.min(1, latest / panelsFraction) * (panels.length - 1);
    const idx = Math.min(panels.length - 1, Math.max(0, Math.round(panelProgress)));
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (["ArrowRight", "PageDown", "ArrowLeft", "PageUp"].includes(event.key)) {
      event.preventDefault();
      const direction = event.key === "ArrowRight" || event.key === "PageDown" ? 1 : -1;
      window.scrollBy({ top: direction * window.innerHeight, behavior: "smooth" });
    }
  }

  function goToIndex(i: number) {
    const el = trackRef.current;
    if (!el || panels.length <= 1) return;
    const targetProgress = (i / (panels.length - 1)) * panelsFraction;
    const top = el.offsetTop + targetProgress * (el.offsetHeight - window.innerHeight);
    window.scrollTo({ top, behavior: "smooth" });
  }

  return (
    <div
      ref={trackRef}
      className={`relative ${className}`}
      style={{ height: `${trackVh}vh` }}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label="Horizontal scroll section"
    >
      {/* Sticky pinned viewport: stays fixed on screen for the whole tall
          track below, while `x` pans its contents horizontally as the user
          scrolls vertically past the track. Clipped rather than hidden, so
          focusing a link in another panel cannot scroll it out of line. */}
      <div className="sticky top-0 h-screen overflow-clip">
        {/* Single persistent background layer for the whole pinned viewport
            — sits behind every panel so the hero photo stays visually
            continuous as the track pans, instead of each panel re-rendering
            its own copy at a different (fading) opacity. */}
        {background && <div className="absolute inset-0 z-0">{background}</div>}
        <m.div className="relative z-10 flex h-full" style={{ x, willChange: "transform" }}>
          {panels.map((panel, i) => (
            // Tabbing into a panel that is off to the side brings it into view.
            <PanelFrame key={i} onFocus={() => i !== activeIndex && goToIndex(i)}>
              {panel.content}
            </PanelFrame>
          ))}
        </m.div>

        <div className="absolute inset-x-0 bottom-2 z-20 mx-auto flex w-fit">
          {panels.map((panel, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goToIndex(i)}
              aria-label={`Go to ${panel.label}`}
              aria-current={i === activeIndex ? "true" : undefined}
              className="group flex h-11 min-w-6 items-center justify-center rounded-md px-1 outline-offset-0"
            >
              <span
                className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ease-out ${
                  i === activeIndex ? "w-6 bg-lime" : "w-1.5 bg-white/30 group-hover:bg-white/70"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * One panel's slot in the track.
 *
 * This used to derive its own opacity/scale from the shared spring value
 * (fading/shrinking neighbors as they receded from focus), so the pan read
 * as a designed transition rather than a flat filmstrip being dragged
 * sideways. But every panel here sits on top of one shared, non-moving
 * `PersistentPanelBackground` layer specifically so the hero photo reads as
 * continuous across the whole track — and each panel additionally paints
 * its own local scrim (an `ink/NN` wash) over that shared layer for text
 * contrast. Fading a panel's opacity faded its scrim along with it, and
 * during a transition *two* adjacent panels are simultaneously below full
 * opacity/scale at once, both under-scrimmed at the same moment — which let
 * the brighter, un-scrimmed shared background bleed through right at the
 * seam between them (worse still, the scale-down physically pulled each
 * panel's edge inward, opening a real gap onto that raw background). That
 * showed up as a visible lighter band exactly at the panel boundary while
 * panning — the opposite of the "one continuous background" effect this
 * whole component exists for. Removed; panels now stay flush at opacity 1
 * so nothing exposes the shared background layer between them.
 */
function PanelFrame({ children, onFocus }: { children: ReactNode; onFocus: () => void }) {
  return (
    // w-full (not w-screen) so each panel's actual rendered width matches
    // the pinned viewport's real width — the viewport is a normal block
    // box inside the sidebar-padded body, not the full window, so it's
    // narrower than 100vw by the sidebar's width on desktop. A w-screen
    // panel used to overflow that box; translateX(-N * 100%), a
    // percentage of the row's own (correctly-sized) box, then undershot
    // by the difference on every step, worse with each panel — by the
    // last panel on a page with several, it was visibly cropped.
    <div className="h-full w-full flex-shrink-0 overflow-clip" onFocus={onFocus}>
      {children}
    </div>
  );
}
