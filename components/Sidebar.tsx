"use client";

import Image from "next/image";
import { MetalRing } from "@/components/ui/MetalRing";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Mail } from "lucide-react";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { portfolio } from "@/lib/portfolio";
import { socialIcons } from "@/components/Footer";

const SIDEBAR_WIDTH = 260;

/** Sub-items shown in the accordion submenu under a given nav item's href.
 * Work lists featured case studies only (the full set is too long for a
 * nav and lives on /work itself), closed by an "All events" link there. */
// Shorter names for the sidebar only. Page headings keep the full title.
const NAV_LABELS: Record<string, string> = {
  "Founders Summit Afterparty": "Founders Summit",
  "Chainlink Meetup Manila": "Chainlink Manila",
  "Studio & Podcast Production": "Studio Production",
};

const navLabel = (title: string) => NAV_LABELS[title] ?? title.replace(/\band\b/gi, "&");

const SUBMENUS: Record<string, { label: string; href: string }[]> = {
  "/services": services.map((s) => ({ label: navLabel(s.title), href: `/services/${s.slug}` })),
  "/work": [
    ...portfolio.filter((p) => p.featured).map((p) => ({ label: navLabel(p.title), href: `/work/${p.slug}` })),
    { label: "All events", href: "/work" },
  ],
};

export function Sidebar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop: fixed left column */}
      <aside
        style={{ width: SIDEBAR_WIDTH }}
        className="fixed inset-y-0 left-0 z-50 hidden flex-col overflow-hidden border-r border-glass-border bg-ink-deep md:flex"
      >
        <div className="relative flex h-full flex-col overflow-y-auto px-6 py-8">
          <Link href="/" className="flex items-center">
            <Image src="/logo.jpg" alt="GN Club" width={56} height={56} className="h-14 w-14 rounded-xl" />
          </Link>

          <SidebarNav pathname={pathname} />

          <MetalRing className="mt-8">
<Link
            href="/contact"
            className="inline-block rounded-full bg-lime px-5 py-2 text-center text-sm font-medium text-ink outline-none transition-colors duration-200 hover:bg-[#d7ff66] focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            Start a project
          </Link>
</MetalRing>

          <div className="flex-1" />

          <div className="flex flex-col gap-3.5 border-t border-glass-border pt-6 text-xs text-fog-dim">
            <a
              href={`mailto:${site.contact.email}`}
              className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-lime"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="truncate">{site.contact.email}</span>
            </a>

            <div className="flex items-center gap-2">
              {site.socials.map((s) => {
                const Icon = socialIcons[s.label];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-fog-dim transition-[color,background-color] duration-200 hover:bg-glass hover:text-lime"
                  >
                    {Icon ? <Icon className="h-3.5 w-3.5" aria-hidden /> : s.label}
                  </a>
                );
              })}
            </div>

            <span className="tabular-nums text-fog-dim/70">© {new Date().getFullYear()} GN Club</span>
          </div>
        </div>
      </aside>

      {/* Mobile: slim top bar with hamburger */}
      <MobileTopBar pathname={pathname} />
    </>
  );
}

export const SIDEBAR_WIDTH_PX = SIDEBAR_WIDTH;

function SidebarNav({ pathname }: { pathname: string }) {
  // Hover-previewed section (desktop pointer). Cleared on mouse leave.
  const [hovered, setHovered] = useState<string | null>(null);

  // The section implied by the current route, e.g. viewing /services/digital
  // keeps the Services submenu expanded without needing to hover it.
  const activeSection =
    site.nav.find((item) => SUBMENUS[item.href] && (pathname === item.href || pathname.startsWith(`${item.href}/`)))
      ?.href ?? null;

  // Only one submenu open at a time: hover wins, otherwise fall back to
  // whichever section the current route belongs to.
  const openHref = hovered ?? activeSection;

  return (
    <nav className="mt-12 flex flex-col gap-1">
      {site.nav.map((item) => {
        const subItems = SUBMENUS[item.href];
        const sectionActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
        const isOpen = Boolean(subItems) && openHref === item.href;

        return (
          <div
            key={item.href}
            className="relative"
            onMouseEnter={() => subItems && setHovered(item.href)}
            onMouseLeave={() => subItems && setHovered((h) => (h === item.href ? null : h))}
          >
            <div className="group relative flex items-center">
              <Link
                href={item.href}
                aria-expanded={subItems ? isOpen : undefined}
                className="flex flex-1 items-center py-2.5 pl-4 text-[13px] font-medium uppercase tracking-[0.1em] text-fog-dim transition-colors duration-200 hover:text-fog"
              >
                <span
                  className={`absolute left-0 top-1/2 h-4 w-px -translate-y-1/2 origin-center bg-lime transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    sectionActive ? "scale-y-100" : "scale-y-0 group-hover:scale-y-100"
                  }`}
                />
                <span className={sectionActive ? "text-fog" : ""}>{item.label}</span>
              </Link>
            </div>

            {subItems && (
              <AnimatePresence initial={false}>
                {isOpen && (
                  <m.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <ul className="flex flex-col gap-0.5 py-1">
                      {subItems.map((sub) => {
                        // A sub-item pointing back at its own section (Work's
                        // "All events") never lights up: the parent item
                        // already marks that page, so it would double-highlight.
                        const subActive = sub.href !== item.href && pathname === sub.href;
                        return (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              className={`block py-1.5 pl-8 text-[11px] uppercase tracking-[0.08em] transition-colors duration-200 ${
                                subActive ? "text-lime" : "text-fog-dim hover:text-lime"
                              }`}
                            >
                              {sub.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </m.div>
                )}
              </AnimatePresence>
            )}
          </div>
        );
      })}
    </nav>
  );
}

function MobileTopBar({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-glass-border bg-ink md:hidden">
      <div className="flex items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center" onClick={() => setOpen(false)}>
          <Image src="/logo.jpg" alt="GN Club" width={40} height={40} className="h-10 w-10 rounded-md" />
        </Link>

        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5"
        >
          <span className={`h-px w-5 bg-fog transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`} />
          <span className={`h-px w-5 bg-fog transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-px w-5 bg-fog transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="origin-top overflow-hidden border-b border-glass-border bg-ink"
          >
            <nav className="flex flex-col gap-1 px-6 py-4">
              {site.nav.map((item, i) => (
                <m.div
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 + i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`inline-block py-2 text-sm font-medium uppercase tracking-[0.12em] transition-colors ${
                      pathname === item.href ? "text-lime" : "text-fog-dim hover:text-fog"
                    }`}
                  >
                    {item.label}
                  </Link>
                </m.div>
              ))}
              <m.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.05 + site.nav.length * 0.04, ease: [0.16, 1, 0.3, 1] }}
              >
                <MetalRing className="mt-2">
<Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="inline-block rounded-full bg-lime px-5 py-2 text-center text-sm font-medium text-ink outline-none transition-[transform,box-shadow] duration-300 focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-ink active:scale-95"
                >
                  Start a project
                </Link>
</MetalRing>
              </m.div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
