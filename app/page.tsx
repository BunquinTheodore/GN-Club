import dynamic from "next/dynamic";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { ServiceBento } from "@/components/ServiceBento";
import { Testimonials } from "@/components/Testimonials";
import { CTASection } from "@/components/CTASection";

// Below the fold, so it loads as its own chunk. It is still server-rendered into the HTML (no layout
// shift, nothing hidden), but React hydrates it in its own time-sliced task after the hero is
// interactive instead of as part of one long blocking hydration of the whole page.
const PortfolioGrid = dynamic(() => import("@/components/PortfolioGrid").then((mod) => mod.PortfolioGrid));

export default function Home() {
  return (
    <>
      <Hero />

      {/* What we do */}
      <section className="px-6 py-16 sm:py-24 lg:px-10">
        <div className="mx-auto w-full max-w-7xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-fog-dim">What we do</p>
              <h2 className="mt-2 max-w-2xl text-balance font-display text-3xl tracking-tight text-fog sm:text-4xl">
                Six disciplines, one production team, zero handoffs.
              </h2>
            </div>
            <Link
              href="/services"
              className="-my-3 inline-block shrink-0 rounded-sm py-3 text-sm text-lime underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-lime active:text-fog"
            >
              View all services →
            </Link>
          </div>
          <div className="mt-10 md:mt-14">
            <ServiceBento />
          </div>
        </div>
      </section>

      {/* Recent work */}
      <section className="px-6 py-16 sm:py-24 lg:px-10">
        <div className="mx-auto w-full max-w-7xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-fog-dim">Selected case studies</p>
              <h2 className="mt-2 max-w-2xl text-balance font-display text-3xl tracking-tight text-fog sm:text-4xl">
                Recent work.
              </h2>
            </div>
            <Link
              href="/work"
              className="-my-3 inline-block shrink-0 rounded-sm py-3 text-sm text-lime underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-lime active:text-fog"
            >
              View all work →
            </Link>
          </div>
          <div className="mt-10 md:mt-14">
            <PortfolioGrid featuredOnly />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-16 sm:py-24 lg:px-10">
        <div className="mx-auto w-full max-w-7xl">
          <p className="text-sm font-medium text-fog-dim">What partners say</p>
          <h2 className="mt-2 max-w-2xl text-balance font-display text-3xl tracking-tight text-fog sm:text-4xl">
            Ask the people we&apos;ve built rooms for.
          </h2>
          <div className="mt-10 md:mt-14">
            <Testimonials />
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
