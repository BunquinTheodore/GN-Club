"use client";

import { useEffect, useState, useSyncExternalStore, type ReactElement } from "react";
import type { MetalFx as MetalFxComponent } from "metal-fx";

import { cn } from "cn";

type MetalFx = typeof MetalFxComponent;

let loading: Promise<MetalFx> | null = null;

/** One shared import for every button, fetched only after the page is up. */
function loadMetalFx(): Promise<MetalFx> {
  loading ??= import("metal-fx").then((mod) => {
    mod.setCursorLightConfig({ cursor: false });
    return mod.MetalFx;
  }).catch((error: unknown) => {
    loading = null; // let a later button retry after a network blip
    throw error;
  });
  return loading;
}

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * Liquid metal ring drawn as a click-through overlay on top of a button. The
 * button itself is never wrapped by MetalFx, so it keeps its fill, focus ring,
 * hit area and DOM node whether or not the effect has loaded.
 */
export function MetalRing({
  children,
  paused,
  className,
}: {
  children: ReactElement;
  paused?: boolean;
  /** Layout classes (margins, width, shrink) for the outer box. */
  className?: string;
}) {
  const [Fx, setFx] = useState<MetalFx | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );

  useEffect(() => {
    let active = true;
    loadMetalFx().then(
      (component) => {
        if (active) setFx(() => component);
      },
      (error: unknown) => {
        console.warn("Liquid metal effect unavailable", error);
      },
    );
    return () => {
      active = false;
    };
  }, []);

  return (
    <span className={cn("metal-ring relative inline-flex [&>:first-child]:flex-1", className)}>
      {children}
      {Fx && (
        <span aria-hidden="true" className={cn("pointer-events-none absolute inset-0", paused && "opacity-50")}>
          <Fx
            variant="button"
            preset="silver"
            theme="dark"
            innerShadow
            disableGlow
            ringCssPx={2}
            borderRadius={999}
            normalizeHostStyles={false}
            paused={paused || reducedMotion}
          >
            <span className="block h-full w-full rounded-full" />
          </Fx>
        </span>
      )}
    </span>
  );
}
