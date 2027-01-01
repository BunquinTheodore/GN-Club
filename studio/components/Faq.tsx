"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faq } from "@/lib/faq";
import { Reveal } from "@/components/motion";

export function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="grid gap-12 px-5 pt-24 md:grid-cols-2 md:px-8 md:pt-32 lg:gap-20">
      <Reveal>
        <h2 className="text-[clamp(5rem,12vw,11rem)] font-semibold leading-[0.85] tracking-[-0.05em]">FAQ</h2>
        <p className="mt-8 max-w-xs text-[15px] leading-relaxed text-sub">
          Got questions? We&apos;ve got answers. Here&apos;s everything you need to know about working with us.
        </p>
      </Reveal>

      <div className="space-y-3 self-start">
        {faq.map((item, i) => {
          const open = openIndex === i;
          return (
            <Reveal key={item.question} delay={i * 0.04}>
              <div className="rounded-card bg-card">
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? -1 : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left md:p-6"
                >
                  <span className="text-[15px] font-medium tracking-tight md:text-base">{item.question}</span>
                  <span
                    className={`grid size-7 shrink-0 place-items-center rounded-full transition-colors ${
                      open ? "bg-ink text-white" : "bg-ink text-white"
                    }`}
                    aria-hidden
                  >
                    <Plus className={`size-3.5 transition-transform duration-300 ${open ? "rotate-45" : ""}`} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-6 text-[15px] leading-relaxed text-sub md:px-6">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
