"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronDown, ChevronRight } from "lucide-react";
import { services } from "@/lib/services";
import { getMedia } from "@/lib/media";
import { DuotoneImage } from "@/components/DuotoneImage";
import { PersistentPanelBackground } from "@/components/PersistentPanelBackground";
import { ScrollJackTrack, type ScrollJackPanel } from "@/components/ScrollJackTrack";
import { PanelReveal } from "@/components/PanelReveal";
import { CTASection } from "@/components/CTASection";
import { MetalRing } from "@/components/ui/MetalRing";

type ServiceDetailPanelsProps = {
  slug: string;
};

export function ServiceDetailPanels({ slug }: ServiceDetailPanelsProps) {
  const service = services.find((s) => s.slug === slug);
  if (!service) return null;

  const gallery = service.gallery ?? [service.media];

  const panels: ScrollJackPanel[] = [
    {
      label: "Overview",
      content: (
        <section className="relative flex h-full flex-col justify-center px-6 pb-14 pt-24 sm:pb-16 sm:pt-16 md:pt-16 lg:px-10">
          <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/25 to-ink" />
          <div className="relative mx-auto w-full max-w-6xl [container-type:inline-size]">
            <PanelReveal>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm text-fog-dim transition-colors hover:text-lime"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to services
              </Link>
              <h1 className="mt-5 text-balance font-display text-4xl leading-[1.05] tracking-tight text-fog sm:text-6xl">
                {service.title}
              </h1>
              {service.tagline && (
                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-fog-dim xl:max-w-none xl:whitespace-nowrap xl:text-[length:min(1.125rem,1.75cqi)]">{service.tagline}</p>
              )}
            </PanelReveal>
          </div>
        </section>
      ),
    },
    {
      // One surface for the whole slide: photo flush on the left, and the
      // heading, framing line and every item grouped on the right, so the
      // list reads as a single set instead of loose text.
      label: "What's included",
      content: (
        <section className="relative flex h-full flex-col justify-center px-6 pb-14 pt-24 sm:pb-16 sm:pt-16 md:pt-16 lg:px-10">
          <div className="absolute inset-0 bg-ink/50" />
          <PanelReveal className="relative mx-auto w-full max-w-6xl">
            <div className="grid overflow-hidden rounded-3xl border border-glass-border bg-ink-raised xl:grid-cols-[0.85fr_1.15fr]">
              <div className="relative h-44 md:hidden xl:block xl:h-auto xl:min-h-[24rem]">
                <DuotoneImage src={getMedia(service.card ?? service.media)} alt="" sizes="(min-width: 768px) 500px, 100vw" />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 xl:p-14">
                <h2 className="font-display text-2xl tracking-tight text-fog sm:text-3xl">
                  What&apos;s included
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-fog-dim sm:text-base">{service.blurb}</p>
                <ul className="mt-7 grid gap-x-10 gap-y-3 sm:grid-cols-2 md:mt-9 md:gap-y-4">
                  {service.items.map((item) => (
                    <li key={item} className="text-base leading-snug text-fog xl:text-lg">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </PanelReveal>
        </section>
      ),
    },
  ];

  if (service.overview && service.overview.length > 0) {
    panels.push({
      label: "Details",
      content: (
        <section className="relative flex h-full flex-col justify-center px-6 pb-14 pt-24 sm:pb-16 sm:pt-16 md:pt-16 lg:px-10">
          {/* Darker than the Overview panel's scrim (this one is
              text-heavy), but no longer near-opaque — the persistent
              background behind the whole track stays visible through it. */}
          <div className="absolute inset-0 bg-ink/55" />
          <div className="relative mx-auto w-full max-w-7xl">
            <PanelReveal>
              <h2 className="font-display text-2xl tracking-tight text-fog sm:text-3xl">Overview</h2>
            </PanelReveal>
            <div className="mt-8 grid gap-x-16 gap-y-6 md:grid-cols-2">
              {service.overview!.map((paragraph, i) => (
                <PanelReveal key={i} delay={0.06 + i * 0.06}>
                  <p className="text-base leading-relaxed text-fog-dim sm:text-lg">{paragraph}</p>
                </PanelReveal>
              ))}
            </div>
          </div>
        </section>
      ),
    });
  }

  if (service.process && service.process.length > 0) {
    panels.push({
      // A horizontal run of steps (not a 2x2 grid) — a process read
      // left-to-right across the full width of the frame matches the
      // page's own left-to-right pan instead of cutting against it.
      label: "Process",
      content: (
        <section className="relative flex h-full flex-col justify-center px-6 pb-14 pt-24 sm:pb-16 sm:pt-16 md:pt-16 lg:px-10">
          {/* This panel previously had no background image at all, which is
              exactly the abrupt cut the persistent background fixes — it now
              shows through directly, with only a light scrim for the
              heading/step-card text. */}
          <div className="absolute inset-0 bg-ink/30" />
          <div className="relative mx-auto w-full max-w-7xl">
            <PanelReveal>
              <h2 className="font-display text-2xl tracking-tight text-fog sm:text-3xl">How it runs</h2>
            </PanelReveal>
            <ol className="mt-8 grid gap-y-8 sm:grid-cols-2 sm:gap-y-12 lg:mt-12 lg:grid-cols-4">
              {service.process!.map((step, i, steps) => {
                const isLast = i === steps.length - 1;
                return (
                  <li key={step.title} style={{ "--step": i } as CSSProperties}>
                    <PanelReveal delay={0.05 + i * 0.05}>
                      <div className="flex items-center">
                        <MetalRing className="shrink-0 rounded-full">
                          <span className="gn-step-node flex size-16 items-center justify-center rounded-full font-display text-xl tabular-nums lg:size-20 lg:text-2xl">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </MetalRing>
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className={`hidden flex-1 items-center justify-evenly px-2 text-lime ${
                              i % 2 === 0 ? "sm:flex" : "lg:flex"
                            }`}
                          >
                            {[0, 1, 2].map((k) => (
                              <ChevronRight
                                key={k}
                                className="gn-step-arrow size-6 lg:size-7"
                                style={{ "--k": k } as CSSProperties}
                                strokeWidth={1.75}
                              />
                            ))}
                          </span>
                        )}
                      </div>
                      <div className="sm:pr-8">
                        <h3 className="mt-4 font-display text-base text-fog lg:mt-5">{step.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-fog-dim">{step.description}</p>
                      </div>
                      {!isLast && (
                        <span aria-hidden="true" className="mt-6 flex w-16 flex-col items-center text-lime sm:hidden">
                          {[0, 1, 2].map((k) => (
                            <ChevronDown
                              key={k}
                              className="gn-step-arrow -my-1 size-6"
                              style={{ "--k": k } as CSSProperties}
                              strokeWidth={1.75}
                            />
                          ))}
                        </span>
                      )}
                    </PanelReveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      ),
    });
  }

  panels.push({
    label: "Gallery",
    content: (
      <section className="relative flex h-full flex-col justify-center px-6 pb-14 pt-24 sm:pb-16 sm:pt-16 md:pt-16 lg:px-10">
        {/* Soft scrim only — the gallery's own photos carry the panel, but
            the persistent hero background still bleeds through around/behind
            the grid so the cut into the gallery reads as continuous. */}
        <div className="absolute inset-0 bg-ink/45" />
        <div className="relative mx-auto w-full max-w-7xl">
          <PanelReveal>
            <h2 className="font-display text-2xl tracking-tight text-fog sm:text-3xl">Gallery</h2>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 md:auto-rows-[minmax(160px,auto)] md:gap-4">
              {gallery.map((slot, i) => (
                <div
                  key={`${slot}-${i}`}
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-glass-border transition-colors duration-300 hover:border-lime/40 md:aspect-auto"
                >
                  <div className="absolute inset-0 transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]">
                    <DuotoneImage src={getMedia(slot)} alt={`${service.title} photo ${i + 1}`} />
                  </div>
                </div>
              ))}
            </div>
          </PanelReveal>
        </div>
      </section>
    ),
  });

  panels.push({
    label: "Get in touch",
    content: (
      <div className="relative flex h-full items-center">
        {/* CTASection carries its own DuotoneImage at opacity-40, and only
            over its own (flex-centered, not full-height) content box — it
            doesn't fully occlude the shared persistent background, which
            would otherwise bleed through above/below it unmasked. */}
        <div className="absolute inset-0 bg-ink/50" />
        <div className="relative w-full">
          <CTASection />
        </div>
      </div>
    ),
  });

  return (
    <ScrollJackTrack
      panels={panels}
      background={<PersistentPanelBackground src={getMedia(service.media)} alt={service.title} />}
    />
  );
}
