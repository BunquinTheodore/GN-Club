"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { portfolio, projectsWithPhotos, type Project } from "@/lib/portfolio";
import { getMedia } from "@/lib/media";
import { ProjectDialog } from "@/components/ProjectDialog";

/** These two lead the wall at half the grid each. The rest share it in even rows. */
const LEADS = ["wocee-2026", "global-pizza-party-2026"];
const isLead = (project: Project) => LEADS.includes(project.slug);
const wall = [...projectsWithPhotos.filter(isLead), ...projectsWithPhotos.filter((p) => !isLead(p))];
const withoutPhotos = portfolio.filter((p) => p.slot === null);

export function Work() {
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="work" className="section bg-violet">
      <div className="wrap">
        <h2 className="t-section">we threw these</h2>
        <p className="t-lead mt-5">Pick any event for the story.</p>

        <ul className="wall mt-14 grid grid-cols-2 gap-x-5 gap-y-12 md:mt-20 md:grid-cols-12 md:gap-x-8 md:gap-y-16">
          {wall.map((project) => {
            const large = isLead(project);
            return (
              <li key={project.slug} className={large ? "col-span-2 md:col-span-6" : "md:col-span-4 lg:col-span-3"}>
                <button type="button" onClick={() => setOpen(project)} className="block w-full rounded-[20px] text-left">
                  <span className={`relative block overflow-hidden rounded-[20px] ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
                    <Image
                      src={getMedia(project.slot!)}
                      alt=""
                      fill
                      sizes={large ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"}
                      className="wall-photo object-cover"
                    />
                  </span>
                  <span className={`mt-4 block ${large ? "t-title normal-case" : "text-lg font-extrabold leading-tight"}`}>
                    {project.title}
                  </span>
                  <span className="mt-1 block font-medium text-white/80">
                    {project.tag}
                    {project.abroad ? ", abroad" : ""}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <h3 className="t-title mt-24 md:mt-36">and there&rsquo;s more</h3>
        <ul className="mt-8 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
          {withoutPhotos.map((project) => (
            <li key={project.slug}>
              <button
                type="button"
                onClick={() => setOpen(project)}
                className="min-h-11 w-full py-[0.6875rem] text-left text-lg font-extrabold leading-tight underline-offset-4 hover:text-lime hover:underline"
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
