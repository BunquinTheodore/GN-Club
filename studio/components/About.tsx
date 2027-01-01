import Image from "next/image";
import { Play } from "lucide-react";
import { getMedia } from "@/lib/media";
import { timeline } from "@/lib/timeline";
import { SectionTag, PlusMark } from "@/components/marks";
import { Reveal } from "@/components/motion";

const differentiators = [
  {
    title: "One team, end to end",
    text: "Strategy, build, staffing, AV, and stream all run in house, with a single point of contact.",
    image: "about.team",
  },
  {
    title: "Built for tech and Web3",
    text: "Formats shaped for communities that live online: tournaments, launches, campus tours.",
    image: "bvb.1",
  },
  {
    title: "Straight answers on scope",
    text: "Transparent scoping against your brief and budget. No broker chain, no mystery costs.",
    image: "aster.1",
  },
  {
    title: "Proven here and abroad",
    text: "Productions delivered in the Philippines and abroad, across 7 countries.",
    image: "w3ams.1",
  },
];

export function About() {
  return (
    <section id="studio" className="px-5 pt-24 md:px-8 md:pt-32">
      <div className="flex items-baseline justify-between">
        <Reveal>
          <SectionTag>About us</SectionTag>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="text-lg font-semibold tracking-tight">
            GN Club
          </p>
        </Reveal>
      </div>

      <div className="mt-8 grid gap-8 md:mt-12 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <Reveal delay={0.05}>
          <h2 className="text-[clamp(2.2rem,5vw,4.5rem)] font-medium leading-[1.0] tracking-[-0.035em]">
            How we launch events{" "}
            <span className="text-sub">and productions.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="max-w-md text-[15px] leading-relaxed text-sub md:ml-auto">
            See how one in-house team combines strategy, build, staffing, and show-running to carry an event from a
            layout sketch to a struck venue.
          </p>
        </Reveal>
      </div>

      {/* Numbered differentiator cards */}
      <div className="mt-12 grid gap-3 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
        {differentiators.map((d, i) => (
          <Reveal key={d.title} delay={i * 0.06} className="h-full">
            <div className="flex h-full flex-col rounded-card bg-card p-6">
              <div className="flex items-center justify-end">
                <span className="text-sm text-sub">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="relative mt-8 h-24 w-24 overflow-hidden rounded-xl">
                <Image src={getMedia(d.image)} alt="" fill sizes="96px" className="photo-mono object-cover" />
              </div>
              <p className="mt-auto pt-8 text-[15px] font-medium leading-snug tracking-tight">{d.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-sub">{d.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* How we work — alternating rows */}
      <div className="mt-20 grid gap-12 md:mt-28 md:gap-20">
        <Reveal>
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-ink-soft">
              <Image
                src={getMedia("about.stage")}
                alt="Stage production for a GN Club event"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="photo-mono object-cover"
              />
            </div>
            <div>
              <p className="text-sm text-sub">How we work</p>
              <h3 className="mt-3 text-3xl font-medium leading-tight tracking-[-0.03em] md:text-4xl">
                One team, from strategy to strike.
              </h3>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-sub">
                We plan, build, staff, and run events ourselves, from activations and concerts to trade shows and
                product launches, rather than brokering the work out. That&apos;s what keeps a 350 person conference
                and a rooftop product drop feeling like the same level of craft.
              </p>
            </div>
          </div>
        </Reveal>
        <Reveal>
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
            <div className="md:order-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-ink-soft">
                <Image
                  src={getMedia("case.wocee")}
                  alt="GN Club crew filming at WOCEE 2026"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="photo-mono object-cover"
                />
              </div>
            </div>
            <div className="md:order-1">
              <p className="text-sm text-sub">Virtual production</p>
              <h3 className="mt-3 text-3xl font-medium leading-tight tracking-[-0.03em] md:text-4xl">
                Built for brands whose communities show up online first.
              </h3>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-sub">
                Most of our clients are tech and Web3 brands. Their audiences expect a livestream as polished as the
                room itself, so the same team that builds the stage also runs the 3D virtual production behind it.
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Our story — ruled timeline */}
      <div className="mt-20 md:mt-28">
        <Reveal>
          <p className="text-sm text-sub">Our story</p>
          <h3 className="mt-3 max-w-xl text-3xl font-medium leading-tight tracking-[-0.03em] md:text-4xl">
            From small activations to full scale production.
          </h3>
        </Reveal>
        <ul className="mt-10 border-t border-line">
          {timeline.map((m, i) => (
            <li key={m.title}>
              <Reveal delay={i * 0.04} className="grid items-baseline gap-2 border-b border-line py-6 md:grid-cols-[6rem_minmax(0,4fr)_minmax(0,5fr)] md:gap-8">
                <span className="text-sm text-sub">({String(i + 1).padStart(2, "0")})</span>
                <span className="text-lg font-medium tracking-tight md:text-xl">{m.title}</span>
                <span className="text-[15px] leading-relaxed text-sub">{m.description}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      {/* Showreel panel */}
      <Reveal className="mt-20 md:mt-28">
        <a
          href="https://facebook.com/gnclubofficial"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block aspect-[16/9] overflow-hidden rounded-panel bg-ink md:aspect-[21/9]"
          aria-label="See GN Club on Facebook"
        >
          <Image
            src={getMedia("panel.showreel")}
            alt="The Nexus Stage at WOCEE 2026, produced by GN Club"
            fill
            sizes="100vw"
            className="photo-mono object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
          <PlusMark dark className="left-6 top-6" />
          <PlusMark dark className="bottom-6 right-6" />
          <span className="absolute inset-0 grid place-items-center">
            <span className="flex items-center gap-3 rounded-full bg-white py-2.5 pl-3 pr-6 text-sm font-medium tracking-tight text-ink shadow-lg transition-transform duration-300 group-hover:scale-105">
              <span className="grid size-9 place-items-center rounded-full bg-ink text-white">
                <Play className="ml-0.5 size-4 fill-current" />
              </span>
              See us on Facebook
            </span>
          </span>
        </a>
      </Reveal>
    </section>
  );
}
