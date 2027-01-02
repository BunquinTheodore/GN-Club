"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { services } from "@/lib/services";
import { getMedia } from "@/lib/media";

const NONE = -1;
const SIDE_BY_SIDE = "(min-width: 1024px)";

/** The picked service stretches wide. Its details open below it, or beside the list on a wide screen. */
export function Services() {
  const [openIndex, setOpenIndex] = useState(0);

  // Side by side there is always one service on show.
  useEffect(() => {
    const wide = window.matchMedia(SIDE_BY_SIDE);
    const onWide = () => wide.matches && setOpenIndex((index) => Math.max(index, 0));
    wide.addEventListener("change", onWide);
    return () => wide.removeEventListener("change", onWide);
  }, []);

  function pick(index: number, title: HTMLElement) {
    const stacked = !window.matchMedia(SIDE_BY_SIDE).matches;
    const before = title.getBoundingClientRect().top;
    flushSync(() => setOpenIndex(stacked && index === openIndex ? NONE : index));
    // Details closing above would pull the tapped title off the screen: keep it where it was.
    if (stacked) window.scrollBy({ top: title.getBoundingClientRect().top - before, behavior: "instant" });
  }

  return (
    <section id="services" className="section bg-cyan text-black">
      <div className="wrap">
        <h2 className="t-section">what we do</h2>
        <ul className="relative mt-14 md:mt-20 lg:min-h-[42rem]">
          {services.map((service, i) => {
            const open = openIndex === i;
            return (
              <li key={service.slug}>
                <h3 className="lg:w-7/12 lg:pr-6">
                  <button
                    type="button"
                    onClick={(e) => pick(i, e.currentTarget)}
                    aria-expanded={open}
                    aria-controls={`service-${service.slug}`}
                    className={`service-name display block w-full py-3 text-left text-[clamp(1.75rem,2.9vw,3.15rem)] leading-none lg:py-5 ${open ? "is-open" : ""}`}
                  >
                    {service.title}
                  </button>
                </h3>
                <div
                  id={`service-${service.slug}`}
                  inert={!open}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 lg:absolute lg:right-0 lg:top-0 lg:w-5/12 lg:grid-rows-[1fr] lg:duration-300 ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr] max-lg:duration-0 lg:opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="relative mt-2 aspect-[3/2] overflow-hidden rounded-[20px] lg:mt-0">
                      <Image
                        src={getMedia(service.media)}
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                    </div>
                    <p className="t-lead mt-6">{service.blurb}</p>
                    <ul className="mt-5 grid gap-x-6 gap-y-1.5 pb-8 font-semibold sm:grid-cols-2 lg:pb-0">
                      {service.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
