"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { services } from "@/lib/services";
import { getMedia } from "@/lib/media";

export function Services() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="services" className="bg-pink py-16 text-black md:py-24">
      <h2 className="display px-4 text-[clamp(3rem,11vw,11rem)] md:px-8">what we do</h2>
      <ul className="mt-10 border-t-[3px] border-black">
        {services.map((service, i) => {
          const open = openIndex === i;
          return (
            <li key={service.slug} className={`border-b-[3px] border-black ${open ? "bg-lime" : ""}`}>
              <h3>
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? -1 : i)}
                  aria-expanded={open}
                  aria-controls={`service-${service.slug}`}
                  className="group flex w-full items-center justify-between gap-4 px-4 py-5 text-left transition-colors hover:bg-sun md:px-8 md:py-7"
                >
                  <span className="display min-w-0 text-[clamp(1.6rem,5vw,4.5rem)] !leading-none transition-transform duration-300 group-hover:translate-x-3">
                    {service.title}
                  </span>
                  {open ? <Minus aria-hidden className="size-7 shrink-0" /> : <Plus aria-hidden className="size-7 shrink-0" />}
                </button>
              </h3>
              <div
                id={`service-${service.slug}`}
                inert={!open}
                className={`grid transition-[grid-template-rows] duration-500 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <div className="grid gap-8 px-4 pb-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:px-8">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border-[3px] border-black">
                      <Image src={getMedia(service.media)} alt="" fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
                    </div>
                    <div>
                      <p className="max-w-xl text-xl font-bold leading-snug md:text-3xl">{service.blurb}</p>
                      <ul className="mt-6 grid gap-x-8 gap-y-2 font-semibold sm:grid-cols-2">
                        {service.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
