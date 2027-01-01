import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getMedia } from "@/lib/media";
import { site } from "@/lib/site";
import { PlusMark } from "@/components/marks";
import { Reveal } from "@/components/motion";

export function CaseStudy() {
  return (
    <section className="px-5 pt-24 md:px-8 md:pt-32">
      <div className="grid gap-8 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-16">
        <Reveal>
          <div>
            <p className="text-lg font-semibold tracking-tight">
              GN Club
            </p>
            <p className="mt-4 max-w-[16rem] text-sm leading-relaxed text-sub">
              Every project we take on is designed for long-term community impact.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="text-[clamp(1.5rem,2.8vw,2.4rem)] font-medium leading-[1.15] tracking-[-0.03em]">
            <span className="text-sub">Our approach is simple:</span> we focus on functionality, speed, and clarity,
            making sure every production serves a clear purpose without unnecessary complexity.
          </p>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-sub">
            We don&apos;t overpromise or use flashy marketing language. We simply build well-designed, functional
            productions and strategies that help communities and brands succeed.
          </p>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-3 md:mt-16 lg:grid-cols-3">
        {/* Featured case study — WOCEE 2026 */}
        <Reveal className="h-full">
          <a
            href={`${site.mainSite}/work/wocee-2026`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex h-full min-h-[26rem] flex-col justify-between overflow-hidden rounded-card bg-ink p-7"
          >
            <Image
              src={getMedia("case.wocee")}
              alt="GN Club videographer filming at the WOCEE 2026 expo stage"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="photo-mono object-cover opacity-70 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/30 to-ink/80" />
            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-[15px] font-medium text-white">Case study</p>
                <p className="mt-1 text-[13px] text-white/60">WOCEE 2026 · The Nexus Stage.</p>
              </div>
              <span className="grid size-9 place-items-center rounded-full border border-white/30 text-white" aria-hidden>
                +
              </span>
            </div>
            <div className="relative">
              <p className="text-4xl font-semibold tracking-[-0.04em] text-white/25">
                GN Club
              </p>
              <div className="mt-6 flex items-end justify-between gap-4">
                <p className="max-w-[14rem] text-lg font-medium leading-snug tracking-tight text-white">
                  From staging to staffing, we ran it all.
                </p>
                <span className="flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-white/80 group-hover:text-lime">
                  Case study <ArrowUpRight className="size-4" />
                </span>
              </div>
            </div>
          </a>
        </Reveal>

        {/* Metrics card */}
        <Reveal delay={0.08} className="h-full">
          <div className="flex h-full flex-col justify-between gap-10 rounded-card bg-card p-7">
            <div>
              <p className="text-sm text-sub">Production highlights:</p>
              <p className="mt-4 text-3xl font-medium leading-tight tracking-[-0.03em] md:text-4xl">
                Multi day programming, 20+ sessions, custom build
              </p>
            </div>
            <div>
              <p className="text-sm text-sub">Scope covered:</p>
              <p className="mt-3 text-2xl font-medium tracking-[-0.03em] md:text-3xl">
                Stage · AV · Hosts · Crowd flow
              </p>
            </div>
          </div>
        </Reveal>

        {/* 100% in-house ring card */}
        <Reveal delay={0.16} className="h-full">
          <div className="flex h-full flex-col items-center justify-center gap-8 rounded-card bg-card p-7 text-center">
            <div className="relative grid size-40 place-items-center">
              <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90">
                <circle cx="60" cy="60" r="52" fill="none" stroke="#e9e9e5" strokeWidth="9" />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#0a0a0a"
                  strokeWidth="9"
                  strokeDasharray={`${2 * Math.PI * 52}`}
                  strokeDashoffset={0}
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-4xl font-medium tracking-[-0.03em]">100%</span>
            </div>
            <div>
              <p className="text-[15px] font-medium tracking-tight">In-house crew, every production</p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-sub">
                No brokered-out stages. The team that designs it is the team that runs it.
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <PlusMark className="relative mt-6 hidden md:block" />
    </section>
  );
}
