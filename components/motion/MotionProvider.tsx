"use client";

import type { ReactNode } from "react";
import { LazyMotion, MotionConfig } from "framer-motion";

const loadFeatures = () => import("./motionFeatures").then((mod) => mod.default);

/**
 * Wraps the one component that still moves with framer-motion (ScrollJackTrack). It uses the lightweight
 * `m` component, and the animation features arrive in a separate chunk after hydration. Everything
 * else on the site moves with CSS, so pages without a track never load them.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
