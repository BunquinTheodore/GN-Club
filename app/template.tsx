"use client";

import type { ReactNode } from "react";
import { useCameWithPage } from "@/lib/curtain";

/**
 * Next.js re-mounts template.tsx (unlike layout.tsx, which persists) on every navigation, so this is
 * the lightweight way to bring a newly opened page up softly instead of with a hard cut. The fade is
 * a CSS animation (.gn-page-enter in globals.css), short enough to read as polish, not as a delay.
 *
 * The page a visitor arrives on gets no fade: the loading screen opens that one, and its headline has
 * to be painted from the start.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className={useCameWithPage() ? undefined : "gn-page-enter"}>{children}</div>;
}
