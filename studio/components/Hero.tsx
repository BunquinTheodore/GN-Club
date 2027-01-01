"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { getMedia } from "@/lib/media";
import { team } from "@/lib/team";
import { PillLink, PlusMark } from "@/components/marks";

const pillars = ["Activations & Events", "Full Production", "Digital & Video", "Global Experience"];

const rise = (delay: number, reduced: boolean | null) => ({
  initial: { opacity: 0, y: 40, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: reduced ? { duration: 0 } : { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section id="top" className="px-2.5 pt-[68px] sm:px-3">
      <div className="grain relative min-h-[max(calc(100svh-80px),32rem)] overflow-hidden rounded-panel bg-ink">
        <Image
          src={getMedia("hero.cover")}
          alt="The crowd at a GN Club produced event"
          fill
          priority
          sizes="100vw"
          className="photo-mono object-cover opacity-60"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink/70" />

        <PlusMark dark className="left-6 top-6 md:left-10 md:top-10" />
        <PlusMark dark className="right-6 top-6 md:right-10 md:top-10" />
        <PlusMark dark className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />

        {/* Capability list, right edge */}
        <motion.ul
          {...rise(0.35, reduced)}
          className="absolute right-6 top-1/3 hidden -translate-y-1/2 space-y-2.5 text-right lg:right-12 lg:block"
        >
          {pillars.map((p) => (
            <li key={p} className="text-[15px] font-medium tracking-tight text-white/85">
              {p}
            </li>
          ))}
        </motion.ul>

        {/* Giant wordmark */}
        <motion.div {...rise(0.15, reduced)} className="absolute left-6 top-1/2 -translate-y-[62%] md:left-12">
          <h1 className="text-[clamp(4rem,12.5vw,13rem)] font-semibold leading-[0.86] tracking-[-0.055em] text-white">
            GN Club
          </h1>
          <p className="mt-2 text-[clamp(2rem,5.5vw,5.25rem)] font-medium leading-none tracking-[-0.045em] text-white/95">
            Studio
          </p>
        </motion.div>

        {/* Tagline, bottom-left */}
        <motion.p
          {...rise(0.45, reduced)}
          className="absolute bottom-24 left-6 max-w-[19rem] text-[15px] font-medium leading-snug tracking-tight text-white/90 md:bottom-12 md:left-12 md:max-w-xs"
        >
          No empty stages. No brokered-out production. Just one in-house team building events that move your community.
        </motion.p>

        {/* Copyright, bottom-center */}
        <motion.p
          {...rise(0.5, reduced)}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-sm text-white/70 md:block"
        >
          © {new Date().getFullYear()} GN Club Studio
        </motion.p>

        {/* Founders card, bottom-right */}
        <motion.div {...rise(0.55, reduced)} className="absolute bottom-6 right-6 hidden lg:right-12 lg:block">
          <div className="flex items-center gap-3">
            <div className="flex shrink-0 items-end">
              <div className="relative aspect-[3/4] w-16 overflow-hidden rounded-2xl">
                <Image
                  src={team[0].photo!}
                  alt={team[0].name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="relative -ml-4 aspect-[3/4] w-16 overflow-hidden rounded-2xl border-2 border-card">
                <Image
                  src={team[1].photo!}
                  alt={team[1].name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="flex min-w-44 flex-col justify-between gap-4 rounded-2xl bg-card p-5">
              <div>
                <p className="text-[13px] font-medium leading-tight text-ink">Founder & Head of Production</p>
                <p className="mt-0.5 text-[13px] text-sub">at GN Club</p>
              </div>
              <div>
                <p className="mb-3 text-lg font-medium leading-tight tracking-tight">
                  Harvey & Mark
                </p>
                <PillLink href="#contact" className="h-9 pl-4 text-[13px]">
                  Let&apos;s talk
                </PillLink>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
