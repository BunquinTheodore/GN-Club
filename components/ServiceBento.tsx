import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/services";
import { getMedia } from "@/lib/media";
import { DuotoneImage } from "./DuotoneImage";

const spanClasses: Record<string, string> = {
  lg: "md:col-span-6 md:row-span-2",
  md: "md:col-span-6 md:row-span-1",
  // Three "sm" tiles fall consecutively (Video Production, Logistics,
  // Fabrication & Build) and need to fill a row exactly — col-span-4 on a
  // 12-column grid (below) makes 3 x 33% = 100%, no leftover gap.
  sm: "md:col-span-4 md:row-span-1",
};

// Title/blurb scale follows tile size, so the flagship tile reads as the
// lead of the grid instead of every card competing at the same weight.
const titleClasses: Record<string, string> = {
  lg: "text-2xl sm:text-3xl",
  md: "text-xl",
  sm: "text-lg",
};

export function ServiceBento({ full = false }: { full?: boolean }) {
  return (
    <div
      className={`gn-spotlight grid grid-cols-1 gap-4 md:grid-cols-12 ${
        full ? "md:auto-rows-[minmax(230px,auto)]" : "md:auto-rows-[minmax(210px,auto)]"
      }`}
    >
      {services.map((service) => (
        <Link
          key={service.slug}
          href={`/services/${service.slug}`}
          aria-label={`View details for ${service.title}`}
          // min-h: on phones the tile is taller than its caption, so there is a photo left to look at.
          className={`gn-spot group relative block min-h-60 overflow-hidden rounded-2xl border border-glass-border hover:border-lime/40 active:border-lime/70 md:min-h-0 ${spanClasses[service.span]}`}
        >
          <div className="gn-spot-photo">
            <DuotoneImage
              src={getMedia(service.media)}
              alt={service.title}
              position={service.slug === "digital" ? "center 25%" : undefined}
            />
          </div>
          {/* Bottom scrim for text contrast only; the top of the photo stays untouched. */}
          <div className="gn-scrim pointer-events-none absolute inset-0" />

          <div className={`relative flex h-full flex-col justify-end ${service.span === "lg" ? "p-7" : "p-5"}`}>
            <h3 className={`font-display leading-tight tracking-tight text-fog ${titleClasses[service.span]}`}>
              {service.title}
            </h3>
            <p className="mt-1.5 text-sm leading-snug text-fog/75">{service.blurb}</p>

            <span className="mt-4 inline-flex w-fit items-center gap-1.5 self-start text-sm font-medium text-lime">
              Explore more
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-1" strokeWidth={2} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
