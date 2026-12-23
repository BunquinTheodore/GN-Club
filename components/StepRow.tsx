"use client";

import { useRef, type ReactNode } from "react";
import { useRestOffScreen } from "@/hooks/useRestOffScreen";

/** The numbered steps of a service. Their lights run in turn (.gn-step-node in globals.css) while on screen. */
export function StepRow({ children, className }: { children: ReactNode; className?: string }) {
  const row = useRef<HTMLOListElement>(null);
  useRestOffScreen(row);

  return (
    <ol ref={row} className={className}>
      {children}
    </ol>
  );
}
