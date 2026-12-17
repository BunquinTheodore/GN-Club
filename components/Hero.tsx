import Image from "next/image";
import type { CSSProperties } from "react";
import { ButtonLink } from "./ButtonLink";
import { ClientLogos } from "./ClientLogos";
import { CountUpValue } from "./CountUpValue";
import { site } from "@/lib/site";
import { stats } from "@/lib/stats";

/** Entrance delay; the keyframes live in globals.css (.gn-rise) and run from first paint, without JS. */
function rise(delay: number) {
  return { "--gn-delay": `${delay}s` } as CSSProperties;
}

export function Hero() {
  return (
    <>
      {/* Fits the window: the cover photo takes whatever height the copy leaves, within its limits. */}
      <section className="flex flex-col pt-[4.5rem] md:min-h-svh md:pt-0">
        {/* The cover is a 1640x518 group shot with the logo baked into its centre. From md up it is
            shown close to its native ratio so the whole team stays in frame; phones crop to the centre. */}
        <div className="relative aspect-[4/3] max-h-[42svh] w-full overflow-hidden sm:aspect-[2/1] md:aspect-auto md:max-h-[min(max(31.6vw,22rem),56svh)] md:min-h-[220px] md:flex-[999]">
          <Image
            src="/hero-cover.jpg"
            alt="GN Club team and attendees at an event, with the GN Club logo"
            fill
            priority
            fetchPriority="high"
            sizes="(min-width: 768px) calc(100vw - 260px), (min-width: 640px) 160vw, 240vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col justify-center border-t border-glass-border px-6 py-10 md:py-[min(2.5rem,3.5svh)] lg:px-10">
          <div className="mx-auto w-full max-w-7xl">
            <div className="grid gap-6 md:gap-[min(1.5rem,2.5svh)]">
              <div className="gn-rise min-w-0 [container-type:inline-size]">
                <p className="text-sm font-medium text-lime">{site.tagline}</p>
                <h1 className="mt-3 max-w-4xl text-balance text-[clamp(1.875rem,1.1rem+2.6vw,3.25rem)] text-fog md:text-[length:min(clamp(1.875rem,1.1rem+2.3vw,3.25rem),6.6svh)] xl:max-w-none xl:text-[length:min(3.25rem,4.1cqi,6.6svh)]">
                  <span className="xl:block xl:whitespace-nowrap">We Build the Events Tech and Web3</span>{" "}
                  <span className="xl:block xl:whitespace-nowrap">
                    Brands Are <strong className="font-bold">Remembered</strong> For.
                  </span>
                </h1>
              </div>

              <div className="gn-rise flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between xl:gap-10" style={rise(0.1)}>
                <p className="max-w-md text-base leading-relaxed text-fog-dim lg:text-lg">{site.bioShort}</p>
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap xl:shrink-0">
                  <ButtonLink href="/contact">Start a project</ButtonLink>
                  <ButtonLink href="/work" variant="outline">
                    See our work
                  </ButtonLink>
                </div>
              </div>
            </div>

            <dl
              className="gn-rise mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-glass-border pt-6 sm:grid-cols-4 md:mt-[min(2rem,3svh)] md:pt-[min(1.5rem,2.5svh)]"
              style={rise(0.2)}
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <dt className="order-2 mt-1 text-xs text-fog-dim">{stat.label}</dt>
                  <dd>
                    <CountUpValue value={stat.value} className="font-ui text-2xl font-medium text-fog lg:text-3xl" />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <ClientLogos />
    </>
  );
}
