import Image from "next/image";
import { stats } from "@/lib/stats";
import { getMedia } from "@/lib/media";
import { SectionTag, PillLink } from "@/components/marks";
import { Reveal } from "@/components/motion";

export function WhyUs() {
  return (
    <section className="px-5 pt-24 md:px-8 md:pt-32">
      <Reveal>
        <SectionTag>Why choose us</SectionTag>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="mt-8 max-w-4xl text-[clamp(2rem,4.6vw,4rem)] font-medium leading-[1.02] tracking-[-0.035em] md:mt-12">
          Proven results for every production,{" "}
          <span className="text-sub">with a focus on design and functionality</span>
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-ink-soft md:aspect-auto md:h-full md:min-h-[420px]">
            <Image
              src={getMedia("about.team")}
              alt="The GN Club team on site at an activation"
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="photo-mono object-cover"
            />
          </div>
        </Reveal>

        <div className="flex flex-col">
          <Reveal delay={0.08}>
            <p className="max-w-lg text-[15px] leading-relaxed text-sub">
              No fluff, just results. Thoughtful production and tools that make your event easier to run. We focus on
              smart design and useful features, production after production.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-sub">
              Your event&apos;s journey begins with a conversation. Let&apos;s talk today.
            </p>
          </Reveal>
          <div className="mt-8 grid flex-1 grid-cols-2 gap-3">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={0.1 + i * 0.06} className="h-full">
                <div className="flex h-full flex-col justify-between rounded-card bg-card p-6">
                  <div className="flex items-start justify-between">
                    <p className="text-4xl font-medium tracking-[-0.03em] md:text-5xl">{stat.value}</p>
                    <span className="text-sm text-sub">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-10 text-right text-sm text-sub">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.15} className="mt-8">
            <PillLink href="#contact">Let&apos;s talk</PillLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
