"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import type { Project } from "@/lib/portfolio";
import { getMedia } from "@/lib/media";
import { site } from "@/lib/site";

// No case study page for these on gnclubs.events yet.
const unpublished = new Set(["web3-on-campus-nu-lipa", "coinfest-bali"]);

export function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab") return;
      const items = panel.current?.querySelectorAll<HTMLElement>("a[href], button");
      if (!items?.length) return;
      const edge = e.shiftKey ? items[0] : items[items.length - 1];
      const inside = panel.current?.contains(document.activeElement);
      if (inside && document.activeElement !== edge) return;
      e.preventDefault();
      (e.shiftKey ? items[items.length - 1] : items[0]).focus();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    panel.current?.querySelector("button")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      trigger?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-3"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      data-lenis-prevent
    >
      <motion.div
        ref={panel}
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[88svh] w-full max-w-2xl overflow-y-auto rounded-[20px] bg-white text-black"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="sticky top-3 z-10 float-right -mb-12 mr-3 grid size-12 place-items-center rounded-[14px] bg-lime"
        >
          <X className="size-5" />
        </button>
        {project.slot && (
          <div className="relative aspect-[16/10]">
            <Image src={getMedia(project.slot)} alt="" fill sizes="672px" className="object-cover" />
          </div>
        )}
        <div className="p-6 md:p-8">
          <h3 className={`t-title normal-case ${project.slot ? "" : "pr-12"}`}>{project.title}</h3>
          <p className="mt-2 font-bold text-violet">{project.tag}</p>
          <p className="mt-4 leading-relaxed">{project.description}</p>
          <dl className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-3">
            {project.results.map((r) => (
              <div key={r.label}>
                <dt className="text-sm text-black/60">{r.label}</dt>
                <dd className="font-extrabold">{r.value}</dd>
              </div>
            ))}
          </dl>
          {!unpublished.has(project.slug) && (
            <a
              href={`${site.mainSite}/work/${project.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-8 bg-lime hover:bg-sun"
            >
              Read the case study
            </a>
          )}
        </div>
      </motion.div>
    </div>
  );
}
