"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { services } from "@/lib/services";

/** Owner-confirmed figures, plus the number of services listed on this page. */
const figures = [
  { value: "4", label: "years running" },
  { value: "7", label: "countries" },
  { value: String(services.length), label: "services, one team" },
];

const reasons = [
  {
    title: "one team, end to end",
    text: "Strategy, build, staffing, AV, and stream all run in house, with a single point of contact.",
  },
  {
    title: "built for tech and web3",
    text: "Formats shaped for communities that live online: tournaments, launches, campus tours.",
  },
  {
    title: "straight answers on scope",
    text: "Transparent scoping against your brief and budget. No broker chain, no mystery costs.",
  },
  {
    title: "here and abroad",
    text: "Productions delivered in the Philippines and abroad, across 7 countries.",
  },
];

/** The narrowest and widest the heading typeface goes, in percent. */
const NARROW = 50;
const WIDE = 150;

/** The figures stretch from the narrowest letters to the widest as they scroll into view. */
export function Why() {
  const row = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: row, offset: ["start end", "center center"] });
  const width = useTransform(scrollYProgress, [0.15, 1], [NARROW, WIDE]);
  const fontStretch = useMotionTemplate`${width}%`;

  return (
    <section id="why" className="section overflow-clip bg-lime text-black">
      <div className="wrap">
        <h2 className="t-section">why gn club</h2>
        <ul ref={row} aria-label="GN Club in numbers" className="mt-10 grid grid-cols-3 gap-x-4 md:mt-14 md:gap-x-6">
          {figures.map((figure) => (
            <li key={figure.label}>
              <motion.p
                style={{ fontStretch }}
                className="figure display -ml-[0.04em] text-[clamp(4.5rem,27vw,30rem)] leading-[0.8]"
              >
                {figure.value}
              </motion.p>
              <p className="t-lead mt-3">{figure.label}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-16 grid gap-x-6 gap-y-10 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
          {reasons.map((reason) => (
            <li key={reason.title}>
              <h3 className="t-title lg:min-h-[3em]">{reason.title}</h3>
              <p className="mt-3 max-w-sm text-lg font-medium leading-snug">{reason.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
