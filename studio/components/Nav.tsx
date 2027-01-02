"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/lib/site";
import { Logo } from "@/components/Logo";

export function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const toggle = useRef<HTMLButtonElement>(null);

  // While the menu is open: Escape closes it, and the page behind cannot scroll or take focus.
  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    const wide = window.matchMedia("(min-width: 768px)");
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onWide = () => wide.matches && setOpen(false);
    behind.forEach((el) => (el.inert = true));
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      behind.forEach((el) => (el.inert = false));
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 bg-black">
        <nav className="wrap flex h-16 items-center justify-between">
          <a href="#top" onClick={close} aria-label="GN Club home">
            <Logo className="h-10 w-auto" />
          </a>
          <ul className="hidden items-center gap-8 md:flex">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-flex min-h-11 min-w-11 items-center justify-center font-bold transition-colors hover:text-lime">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            ref={toggle}
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center md:hidden"
          >
            {open ? <X className="size-7" /> : <Menu className="size-7" />}
          </button>
        </nav>
      </header>

      {open && (
        <div data-lenis-prevent className="fixed inset-0 z-30 flex flex-col overflow-y-auto bg-violet px-[clamp(1.25rem,3.5vw,3.5rem)] pb-10 pt-24">
          <nav className="my-auto flex shrink-0 flex-col gap-2">
            {site.nav.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                onClick={close}
                style={{ animationDelay: `${i * 60}ms` }}
                className="display stretch-in py-1 text-[clamp(2.5rem,min(15vw,11vh),5rem)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-bold">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 min-w-11 items-center">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
