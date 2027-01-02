import { LogoStage } from "@/components/LogoStage";

export function Hero() {
  return (
    <section id="top" className="flex min-h-svh flex-col pt-16">
      <LogoStage className="min-h-44 flex-1" logoClassName="my-[min(2.5rem,5svh)] w-[min(68vw,36rem,80svh-14rem)] min-w-44" />
      <div className="wrap py-8 md:py-10">
        {/* Sized so the first line runs the full width of the grid. */}
        <h1 className="display -ml-[0.03em] whitespace-nowrap text-[12.8vw] leading-[0.94] md:text-[min(7.4vw,7.75rem)]">
          <span className="stretch-in block">
            events that <br className="md:hidden" />
            move<span className="md:hidden"> your</span>
          </span>
          <span className="stretch-in block [animation-delay:120ms]">
            <span className="hidden md:inline">your </span>community
          </span>
        </h1>
        <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
          <p className="max-w-lg text-lg font-medium leading-snug">
            One in house team plans, builds and runs your event, from the first brief to the last cable packed.
          </p>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href="#contact" className="btn bg-lime hover:bg-sun">
              Plan an event
            </a>
            <a href="#work" className="btn bg-white hover:bg-sun">
              See our events
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
