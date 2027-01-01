"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { services } from "@/lib/services";
import { getMedia } from "@/lib/media";
import { site } from "@/lib/site";
import { SectionTag, PillLink } from "@/components/marks";
import { Reveal } from "@/components/motion";

export function Services() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="services" className="px-2.5 pt-24 sm:px-3 md:pt-32">
      <div className="grain rounded-panel bg-ink px-5 py-16 md:px-12 md:py-24">
        <Reveal>
          <SectionTag dark>What we do</SectionTag>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-8 text-center text-[clamp(2.6rem,12vw,11rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-white md:mt-12">
            Services<span className="text-white">.</span>
            <sup className="ml-3 align-super text-[0.22em] font-normal tracking-normal text-white/50">
              ({services.length})
            </sup>
          </h2>
        </Reveal>

        <div className="mt-12 border-b border-white/10 md:mt-16">
          {services.map((service, i) => {
            const open = openIndex === i;
            return (
              <Reveal key={service.slug} delay={i * 0.03}>
                <div className="border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? -1 : i)}
                    aria-expanded={open}
                    className="group flex w-full items-center gap-4 py-6 text-left md:gap-8 md:py-8"
                  >
                    <span className="w-14 shrink-0 text-sm text-white/50">
                      ({String(i + 1).padStart(3, "0")})
                    </span>
                    <span className="relative hidden h-16 w-24 shrink-0 overflow-hidden rounded-xl sm:block">
                      <Image
                        src={getMedia(service.media)}
                        alt=""
                        fill
                        sizes="96px"
                        className="photo-mono object-cover"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xl md:truncate font-medium tracking-tight text-white md:text-3xl">
                        {service.title}
                      </span>
                      {!open && (
                        <span className="mt-1 hidden max-w-md truncate text-sm text-white/50 md:block">
                          {service.blurb}
                        </span>
                      )}
                    </span>
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-full border transition-colors md:size-12 ${
                        open ? "border-white bg-white text-ink" : "border-white/25 text-white group-hover:border-white/60"
                      }`}
                      aria-hidden
                    >
                      {open ? <Minus className="size-4" /> : <Plus className="size-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-8 pb-8 pl-0 md:grid-cols-[14rem_minmax(0,1fr)] md:pb-10 md:pl-[5.5rem]">
                          <div className="relative hidden h-36 overflow-hidden rounded-card md:block">
                            <Image
                              src={getMedia(service.media)}
                              alt={service.title}
                              fill
                              sizes="224px"
                              className="photo-mono object-cover"
                            />
                          </div>
                          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
                            <p className="max-w-md text-[15px] leading-relaxed text-white/70">{service.blurb}</p>
                            <div className="md:max-w-xl">
                              <p className="mb-3 text-sm text-white/50">Categories</p>
                              <ul className="grid grid-cols-2 gap-x-8 gap-y-2">
                                {service.items.map((item) => (
                                  <li key={item} className="text-[13px] font-medium tracking-tight text-white">
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-12 flex justify-center md:mt-16">
          <PillLink href="#contact" dark>
            Get started
          </PillLink>
        </Reveal>
      </div>
    </section>
  );
}
