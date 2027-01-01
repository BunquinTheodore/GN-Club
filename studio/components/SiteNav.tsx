"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { portfolio } from "@/lib/portfolio";
import { site } from "@/lib/site";

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const count = portfolio.length;

  // While the menu is open: Escape closes it, and the page behind cannot scroll or take focus.
  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    behind.forEach((el) => (el.inert = true));
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      behind.forEach((el) => (el.inert = false));
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 bg-paper">
        <nav className="flex h-[60px] items-center gap-6 px-5 md:px-8">
          <a href="#top" onClick={() => setOpen(false)} className="flex items-center gap-2.5" aria-label="GN Club Studio home">
            <Image src="/brand/gn-club.svg" alt="" width={30} height={22} className="rounded-[6px]" />
            <span className="text-[17px] font-semibold tracking-tight">
              GN Club
            </span>
          </a>

          <div className="hidden flex-1 items-center justify-evenly md:flex">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-[15px] font-medium tracking-tight text-ink transition-opacity hover:opacity-60"
              >
                {item.label}
                {item.label === "Projects" && (
                  <sup className="ml-1 text-[11px] font-normal text-sub">{count}</sup>
                )}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="ml-auto flex h-11 w-11 flex-col items-end justify-center gap-[7px] md:ml-0"
          >
            <span
              className={`h-[2px] bg-ink transition-all duration-300 ${open ? "w-7 translate-y-[4.5px] rotate-45" : "w-7"}`}
            />
            <span
              className={`h-[2px] bg-ink transition-all duration-300 ${open ? "w-7 -translate-y-[4.5px] -rotate-45" : "w-5"}`}
            />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            data-lenis-prevent
            className="fixed inset-0 z-30 flex flex-col overflow-y-auto bg-ink px-6 pb-10 pt-24 md:px-16"
          >
            <nav className="mt-auto flex shrink-0 flex-col">
              {site.nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-white/10 py-[min(1.25rem,2.4vh)] text-[clamp(1.75rem,8vh,3rem)] font-medium tracking-tight text-white transition-colors hover:text-lime md:text-[clamp(2rem,9vh,4.5rem)]"
                >
                  {item.label}
                  {item.label === "Projects" && (
                    <sup className="ml-2 text-xl font-normal text-white/50 md:text-3xl">{count}</sup>
                  )}
                </motion.a>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="mb-auto mt-8 flex shrink-0 flex-wrap gap-x-8 gap-y-3"
            >
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-white/60 transition-colors hover:text-white"
                >
                  {s.label} ↗
                </a>
              ))}
              <a href={`mailto:${site.contact.email}`} className="text-sm font-medium text-white/60 hover:text-white">
                {site.contact.email}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
