import { Plus } from "lucide-react";
import { testimonials } from "@/lib/testimonials";
import { proofStats } from "@/lib/stats";
import { SectionTag, PillLink } from "@/components/marks";
import { Reveal } from "@/components/motion";

export function Testimonials() {
  return (
    <section className="px-5 pt-24 md:px-8 md:pt-32">
      <div className="relative">
        <Reveal>
          <SectionTag>Testimonials</SectionTag>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-8 text-center text-[clamp(2.6rem,12vw,11rem)] font-semibold leading-[0.9] tracking-[-0.05em] md:mt-12">
            Experiences.
          </h2>
          <p className="mt-4 text-xl font-medium tracking-tight md:text-2xl">©{new Date().getFullYear()}</p>
        </Reveal>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-3 md:mt-16 lg:grid-cols-4">
        {/* Brand card */}
        <Reveal className="h-full">
          <div className="flex h-full flex-col justify-between rounded-card bg-card p-7">
            <div />
            <div>
              <p className="text-lg font-semibold tracking-tight">
                GN Club
              </p>
              <p className="mt-2 text-[13px] text-sub">Trusted by brands and communities</p>
              <PillLink href="#contact" className="mt-6 w-full justify-center pr-6">
                Start a project
              </PillLink>
            </div>
          </div>
        </Reveal>

        {/* Quote cards */}
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={0.06 * (i + 1)} className="h-full">
            <div className="flex h-full flex-col justify-between gap-6 rounded-card bg-card p-7">
              <div className="flex items-start justify-end">
                <Plus aria-hidden className="size-4 text-ink/30" strokeWidth={1.5} />
              </div>
              <p className="mt-10 text-right text-lg font-medium leading-snug tracking-tight md:mt-16">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-8 flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ink text-xs font-semibold text-lime">
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium tracking-tight">{t.name}</p>
                  <p className="truncate text-xs text-sub">{t.role}</p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Proof numbers */}
      <div className="mt-16 grid gap-8 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
        {proofStats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.06}>
            <p className="text-[clamp(3rem,6vw,5.5rem)] font-medium leading-none tracking-[-0.04em]">{stat.value}</p>
            <p className="mt-2 text-sm text-sub">{stat.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
