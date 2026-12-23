import { testimonials, type Testimonial } from "@/lib/testimonials";
import { Marquee } from "./Marquee";
import { TestimonialCarousel } from "./TestimonialCarousel";

function QuoteCard({ t }: { t: Testimonial }) {
  return (
    <div className="flex h-full flex-col p-6">
      <p className="max-w-[60ch] text-sm leading-relaxed text-fog">&ldquo;{t.quote}&rdquo;</p>
      <div className="mt-6">
        <p className="text-sm font-medium text-fog">{t.name}</p>
        <p className="text-xs text-fog-dim">{t.role}</p>
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <>
      {/* Narrow viewports: a swipeable row — three columns don't fit, and this reads as a
          deliberate, premium touch rather than cramped stacked cards. */}
      <TestimonialCarousel className="md:hidden">
        {testimonials.map((t) => (
          <li key={t.name} className="w-[88%] shrink-0 snap-start">
            <QuoteCard t={t} />
          </li>
        ))}
      </TestimonialCarousel>

      {/* md+: a continuous left-to-right marquee instead of a static grid; a mask fades the edges so
          cards don't hard-cut. */}
      <Marquee
        className="hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] md:block"
        copyClassName="gap-6 pr-6"
      >
        {testimonials.map((t) => (
          <div key={t.name} className="w-[380px] flex-shrink-0">
            <QuoteCard t={t} />
          </div>
        ))}
      </Marquee>
    </>
  );
}
