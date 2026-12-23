import { useEffect, type RefObject } from "react";

/** Marks the element `data-resting` while it is off screen, so the CSS can pause its endless animation. */
export function useRestOffScreen(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const watcher = new IntersectionObserver((entries) => {
      node.toggleAttribute("data-resting", !entries.at(-1)?.isIntersecting);
    });
    watcher.observe(node);
    return () => watcher.disconnect();
  }, [ref]);
}
