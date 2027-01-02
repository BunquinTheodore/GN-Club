"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { portfolio, projectsWithPhotos, type Project } from "@/lib/portfolio";
import { getMedia } from "@/lib/media";
import { ProjectDialog } from "@/components/ProjectDialog";

const colors = ["bg-lime", "bg-sun", "bg-cyan", "bg-pink"];
const hovers = ["hover:text-lime", "hover:text-sun", "hover:text-cyan", "hover:text-white"];
const pinnable = "(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

export function Work() {
  const [open, setOpen] = useState<Project | null>(null);
  // The popup gives focus back to its card on close: that must not move the row.
  const restoring = useRef(false);
  const close = useCallback(() => {
    restoring.current = true;
    setOpen(null);
  }, []);
  // A popup opened from the text list has no card to restore, so the flag must not linger.
  useEffect(() => {
    if (!open) restoring.current = false;
  }, [open]);
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  // How far the row has to travel. Zero means an ordinary swipeable row.
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const query = window.matchMedia(pinnable);
    const measure = () => {
      const row = track.current;
      setDistance(query.matches && row ? Math.max(0, row.scrollWidth - document.documentElement.clientWidth) : 0);
    };
    measure();
    window.addEventListener("resize", measure);
    query.addEventListener("change", measure);
    return () => {
      window.removeEventListener("resize", measure);
      query.removeEventListener("change", measure);
    };
  }, []);

  // Pinning makes this section much taller, so a link to something below it has to be followed again.
  const followed = useRef(false);
  useEffect(() => {
    if (!distance || followed.current) return;
    followed.current = true;
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [distance]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => -v * distance);

  /** A card reached by keyboard is scrolled into the pinned window. */
  function reveal(card: HTMLElement) {
    const restored = restoring.current;
    restoring.current = false;
    if (restored || !distance || !section.current || !card.matches(":focus-visible")) return;
    const left = card.closest("li")!.offsetLeft - 32;
    const top = section.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + Math.min(Math.max(left, 0), distance) });
  }

  const rest = portfolio.filter((p) => p.slot === null);

  return (
    <section id="work" className="bg-violet">
      <div ref={section} style={distance ? { height: `calc(100svh + ${distance}px)` } : undefined}>
        <div className={distance ? "sticky top-0 flex h-svh flex-col justify-center overflow-clip pt-16" : "py-16 md:py-24"}>
          <div className="flex flex-wrap items-end justify-between gap-4 px-4 md:px-8">
            <h2 className="display text-[clamp(3rem,min(9vw,11svh),8rem)]">we threw these</h2>
            <p className="max-w-xs font-bold">Tap any photo for the story. {distance ? "Keep scrolling." : "Swipe for more."}</p>
          </div>
          <motion.ul
            ref={track}
            style={{ x: distance ? x : 0 }}
            className={`mt-8 flex gap-5 px-4 py-4 md:gap-8 md:px-8 ${distance ? "w-max" : "snap-x snap-mandatory scroll-px-4 overflow-x-auto"}`}
          >
            {projectsWithPhotos.map((project, i) => (
              <li key={project.slug} className="shrink-0 snap-start">
                <motion.button
                  type="button"
                  onClick={() => setOpen(project)}
                  onFocus={(e) => reveal(e.currentTarget)}
                  initial={{ rotate: i % 2 ? 2 : -2 }}
                  whileHover={{ rotate: 0, scale: 1.03 }}
                  className={`block w-[78vw] max-w-[30rem] rounded-3xl p-3 text-left text-black sm:w-[26rem] ${colors[i % colors.length]}`}
                >
                  <span className="relative block h-[min(36svh,24rem)] min-h-48 overflow-hidden rounded-2xl">
                    <Image
                      src={getMedia(project.slot!)}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 78vw, 480px"
                      className="object-cover"
                    />
                  </span>
                  <span className="display mt-4 block min-h-[2.4em] text-2xl !leading-[1.05] md:text-3xl">
                    {project.title}
                  </span>
                  <span className="mt-1 block font-bold">
                    {project.tag}
                    {project.abroad ? ", abroad" : ""}
                  </span>
                </motion.button>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      <div className="px-4 pb-16 md:px-8 md:pb-24">
        <h3 className="display text-4xl md:text-6xl">and there&apos;s more</h3>
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
          {rest.map((project, i) => (
            <li key={project.slug}>
              <button
                type="button"
                onClick={() => setOpen(project)}
                className={`display py-2 text-left text-2xl !leading-none underline decoration-2 underline-offset-4 transition-colors md:text-4xl ${hovers[i % hovers.length]}`}
              >
                {project.title}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {open && <ProjectDialog project={open} onClose={close} />}
    </section>
  );
}
