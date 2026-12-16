"use client";

import { m } from "framer-motion";
import { type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  from?: "up" | "left" | "right";
};

const offsets = {
  up: { x: 0, y: 16 },
  left: { x: -16, y: 0 },
  right: { x: 16, y: 0 },
};

export function Reveal({ children, delay = 0, className = "", from = "up" }: RevealProps) {
  const offset = offsets[from];
  return (
    <m.div
      className={`reveal-el ${className}`}
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      // amount: 0 fires as soon as any part of the element is on-screen,
      // instead of requiring a further ~10% scroll past its edge — content
      // was sitting invisible-but-occupying-space for longer than it needed
      // to. The .reveal-el class also gets a CSS print fallback (see
      // app/globals.css) since a JS-gated whileInView never fires when the
      // page is rendered for print/PDF rather than scrolled.
      viewport={{ once: true, amount: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </m.div>
  );
}
