import { useState, useSyncExternalStore } from "react";

/**
 * Milliseconds until the loading screen (components/gn/gn-loader.tsx) starts to lift. 0 once it is on
 * its way up, and on every page opened after the first one.
 *
 * Read from the running CSS animation rather than from a clock, so it stays right however late the
 * script starts.
 */
export function curtainDelay(): number {
  const lift = document.querySelector(".gn-loader")?.getAnimations()[0];
  const delay = lift?.effect?.getTiming().delay ?? 0;
  return Math.max(0, delay - Number(lift?.currentTime ?? 0));
}

export function isOnScreen(node: Element): boolean {
  const { top, bottom } = node.getBoundingClientRect();
  return top < window.innerHeight && bottom > 0;
}

const never = () => () => {};

/** True for a component that arrived in the page's HTML, false for one a click or a link added later. */
export function useCameWithPage(): boolean {
  const hydrating = useSyncExternalStore(never, () => false, () => true);
  const [cameWithPage] = useState(hydrating);
  return cameWithPage;
}
