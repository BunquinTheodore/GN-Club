import Image from "next/image";
import { clients } from "@/lib/clients";
import { getMedia } from "@/lib/media";
import { SectionTag } from "@/components/marks";

export function Clients() {
  const strip = [...clients, ...clients];
  return (
    <section aria-label="Brands we have worked with" className="pt-16 md:pt-20">
      <div className="flex items-baseline gap-6 px-5 md:px-8">
        <SectionTag>Brands we&apos;ve worked with</SectionTag>
      </div>
      <div className="relative mt-6 overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-paper to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-paper to-transparent" />
        <div className="gn-marquee flex w-max gap-3 pr-3 motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:px-5">
          {strip.map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              aria-hidden={i >= clients.length || undefined}
              className={`flex h-20 w-44 shrink-0 items-center justify-center rounded-card bg-card px-8 motion-reduce:w-[calc(50%-0.375rem)] md:h-24 md:w-56 motion-reduce:md:w-56 ${i >= clients.length ? "motion-reduce:hidden" : ""}`}
            >
              {client.logo ? (
                <Image
                  src={getMedia(client.logo)}
                  alt={client.name}
                  width={140}
                  height={56}
                  className="max-h-11 w-auto object-contain"
                />
              ) : (
                <span className="whitespace-nowrap text-lg font-semibold tracking-tight text-ink">{client.name}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
