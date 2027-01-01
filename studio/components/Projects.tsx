"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Ellipsis, X } from "lucide-react";
import { portfolio, projectsWithPhotos, type Project } from "@/lib/portfolio";
import { getMedia } from "@/lib/media";
import { site } from "@/lib/site";
import { SectionTag, PlusMark, PillLink } from "@/components/marks";
import { Reveal } from "@/components/motion";

// No case study page for these on gnclubs.events yet.
const unpublished = new Set(["web3-on-campus-nu-lipa", "coinfest-bali"]);

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  const rest = portfolio.filter((p) => p.slot === null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  function openProject(project: Project) {
    triggerRef.current = document.activeElement as HTMLElement;
    setOpen(project);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "Tab") {
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
        if (!focusables?.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          last.focus();
          e.preventDefault();
        } else if (!e.shiftKey && document.activeElement === last) {
          first.focus();
          e.preventDefault();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("button")?.focus();
    const trigger = triggerRef.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      trigger?.focus();
    };
  }, [open]);

  return (
    <section id="projects" className="px-5 pt-24 md:px-8 md:pt-32">
      <Reveal>
        <div className="flex items-baseline gap-6">
          <SectionTag>Selected productions</SectionTag>
          <span className="text-sm text-sub">({portfolio.length})</span>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="relative mt-8 md:mt-12">
          <PlusMark className="-left-1 top-0 hidden md:block" />
          <h2 className="text-center text-[clamp(2.6rem,14vw,13rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
            Projects.
          </h2>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-6 md:mt-8">
            <p className="text-xl font-medium tracking-tight md:text-2xl">©{new Date().getFullYear()}</p>
            <p className="max-w-md text-[15px] leading-relaxed text-sub">
              We&apos;ve helped tech and Web3 brands fill convention floors, tournament stages, campus halls, and
              community spaces, in the Philippines and abroad. Here are the productions.
            </p>
          </div>
        </div>
      </Reveal>

      {/* Photo grid — every production with confirmed GN Club photography. */}
      <div className="mt-12 grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 md:mt-16">
        {projectsWithPhotos.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 2) * 0.08}>
            <button
              type="button"
              onClick={() => openProject(project)}
              className="group block w-full text-left"
              aria-label={`${project.title}. ${project.tag}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-ink-soft">
                <Image
                  src={getMedia(project.slot!)}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="photo-mono object-cover transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                />
                {project.abroad && (
                  <span className="absolute left-4 top-4 text-[11px] font-medium uppercase tracking-[0.14em] text-white [text-shadow:0_1px_8px_rgb(0_0_0/0.6)]">
                    Abroad
                  </span>
                )}
              </div>
              <div className="mt-3 flex items-center justify-between rounded-card bg-card py-3.5 pl-5 pr-4">
                <p className="min-w-0 text-[15px] font-medium leading-snug tracking-tight">
                  {project.title}
                  <span className="block font-normal text-sub">{project.tag}</span>
                </p>
                <Ellipsis aria-hidden className="ml-3 size-4 shrink-0 text-sub" />
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {/* Index — productions whose confirmed photos aren't in yet. */}
      <Reveal className="mt-16 md:mt-20">
        <div className="flex items-baseline justify-between">
          <h3 className="text-2xl font-medium tracking-tight md:text-3xl">The full index.</h3>
          <span className="text-sm text-sub">({rest.length})</span>
        </div>
        <ul className="mt-6 border-t border-line md:grid md:grid-cols-2 md:gap-x-10">
          {rest.map((project, i) => (
            <li key={project.slug}>
              <button
                type="button"
                onClick={() => openProject(project)}
                className="group flex w-full items-center gap-5 border-b border-line py-5 text-left transition-colors hover:bg-card/60"
              >
                <span className="w-12 shrink-0 text-sm text-sub">({String(i + 1).padStart(3, "0")})</span>
                <span className="min-w-0 flex-1 text-lg font-medium tracking-tight md:text-xl">
                  {project.title}
                </span>
                <span className="hidden shrink-0 text-sm text-sub sm:block md:hidden xl:block">{project.tag}</span>
                {project.abroad && <span className="hidden shrink-0 text-sm text-sub lg:block">Abroad</span>}
                <ArrowUpRight
                  aria-hidden
                  className="size-4 shrink-0 text-sub transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                />
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex justify-center">
          <PillLink href={`${site.mainSite}/work`} external>
            See every case study
          </PillLink>
        </div>
      </Reveal>

      {/* Quick-view dialog */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4 backdrop-blur-sm"
            onClick={() => setOpen(null)}
            role="dialog"
            data-lenis-prevent
            aria-modal="true"
            aria-label={open.title}
          >
            <motion.div
              ref={dialogRef}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-panel bg-card"
            >
              {open.slot && (
                <div className="relative aspect-[16/9] overflow-hidden bg-ink-soft">
                  <Image src={getMedia(open.slot)} alt="" fill sizes="640px" className="photo-mono object-cover" />
                </div>
              )}
              <div className="p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{open.title}</h3>
                    <p className="mt-1 text-sm text-sub">{open.tag}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(null)}
                    aria-label="Close"
                    className="grid size-10 shrink-0 place-items-center rounded-full bg-paper transition-colors hover:bg-line"
                  >
                    <X className="size-4" />
                  </button>
                </div>
                <p className="mt-5 text-[15px] leading-relaxed text-ink/80">{open.description}</p>
                <dl className="mt-6 grid gap-3 sm:grid-cols-3">
                  {open.results.map((r) => (
                    <div key={r.label} className="rounded-card bg-paper p-4">
                      <dt className="text-xs text-sub">{r.label}</dt>
                      <dd className="mt-1 text-sm font-semibold tracking-tight">{r.value}</dd>
                    </div>
                  ))}
                </dl>
                {!unpublished.has(open.slug) && (
                  <a
                    href={`${site.mainSite}/work/${open.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium tracking-tight underline underline-offset-4 hover:opacity-70"
                  >
                    Full case study on gnclubs.events <ArrowUpRight className="size-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
