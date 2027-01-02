"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  useVelocity,
} from "framer-motion";
import { services } from "@/lib/services";

/** A banner of words that drifts, and rushes when the page is scrolled. */
function Strip({ words, direction, className }: { words: string[]; direction: 1 | -1; className: string }) {
  const reduced = useReducedMotion();
  const offset = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const last = useRef(0);
  const x = useTransform(offset, (v) => `${(((v % 50) + 50) % 50) - 50}%`);

  useAnimationFrame((time) => {
    const delta = last.current ? Math.min(time - last.current, 50) / 1000 : 0;
    last.current = time;
    if (reduced) return;
    offset.set(offset.get() + direction * delta * (1.6 + Math.min(Math.abs(velocity.get()) / 180, 14)));
  });

  return (
    <div className={`overflow-hidden whitespace-nowrap py-3 md:py-4 ${className}`}>
      <motion.div style={{ x }} className="flex w-max">
        {[0, 1].map((copy) => (
          <span key={copy} aria-hidden={copy === 1} className="display flex gap-10 pr-10 text-3xl md:text-5xl">
            {words.map((word) => (
              <span key={word}>{word}</span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function Tape() {
  const words = services.map((s) => s.title);
  return (
    <div className="relative z-10 overflow-clip py-8">
      <Strip words={words.slice(0, 4)} direction={-1} className="-mx-4 -rotate-2 bg-lime text-black" />
      <Strip words={words.slice(4)} direction={1} className="-mx-4 mt-2 -rotate-2 bg-pink text-black" />
    </div>
  );
}
