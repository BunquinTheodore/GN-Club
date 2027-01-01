import Image from "next/image";
import { Plus } from "lucide-react";
import { getMedia } from "@/lib/media";
import { site } from "@/lib/site";
import { PillLink } from "@/components/marks";
import { Reveal } from "@/components/motion";

const updates = [
  {
    image: "coinfest.1",
    tag: "Conferences & Expos · Abroad",
    title: "FundedXYZ esport trading competition at Coinfest Asia, Bali",
    href: `${site.mainSite}/work`,
  },
  {
    image: "laspinas.1",
    tag: "Community & Meetup",
    title: "LBank Coffee Consensus at Unlikely Coffee, Las Piñas",
    href: `${site.mainSite}/work`,
  },
  {
    image: "futurum.1",
    tag: "Conferences & Expos · Abroad",
    title: "FUTURUM Payments Georgia panel sessions in Tbilisi",
    href: `${site.mainSite}/work`,
  },
];

export function Updates() {
  return (
    <section className="px-5 pt-24 md:px-8 md:pt-32">
      <div className="grid items-end gap-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <Reveal>
          <h2 className="text-[clamp(2.6rem,5.5vw,5rem)] font-medium leading-[1.0] tracking-[-0.035em]">
            Newest productions and{" "}
            <span className="text-sub">signals from the club.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="flex items-end justify-between gap-6">
            <p className="max-w-[16rem] text-[15px] leading-relaxed text-sub">
              Stay informed about our latest productions, formats, and the communities behind them.
            </p>
            <PillLink href={`${site.mainSite}/work`} external>
              See all
            </PillLink>
          </div>
        </Reveal>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-3 md:mt-16 lg:grid-cols-5">
        {updates.map((update, i) => (
          <Reveal key={update.title} delay={i * 0.08} className="h-full">
            <a
              href={update.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col justify-between rounded-card bg-card p-4"
            >
              <div className="flex items-start justify-between">
                <span className="relative block h-24 w-24 overflow-hidden rounded-xl">
                  <Image
                    src={getMedia(update.image)}
                    alt=""
                    fill
                    sizes="96px"
                    className="photo-mono object-cover transition-all duration-500 group-hover:grayscale-0"
                  />
                </span>
                <span className="grid size-7 place-items-center rounded-full bg-ink text-white" aria-hidden>
                  <Plus className="size-3.5" />
                </span>
              </div>
              <div className="mt-24">
                <p className="text-[13px] text-sub">{update.tag}</p>
                <p className="mt-1.5 text-[15px] font-medium leading-snug tracking-tight">{update.title}</p>
              </div>
            </a>
          </Reveal>
        ))}

        {/* Big feature card */}
        <Reveal delay={0.16} className="h-full lg:col-span-2">
          <a
            href={`${site.mainSite}/work/global-pizza-party-2026`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block h-full min-h-[22rem] overflow-hidden rounded-card bg-ink"
          >
            <Image
              src={getMedia("pizza.4")}
              alt="The crowd at GN Club's hub of the 2026 Global Pizza Party"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="photo-mono object-cover opacity-80 transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <span className="absolute left-6 top-6 text-lg font-semibold tracking-tight text-white">
              GN Club
            </span>
            <span className="absolute bottom-6 left-6 max-w-xs text-2xl font-medium leading-tight tracking-[-0.02em] text-white md:text-3xl">
              What&apos;s new in the club?
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
