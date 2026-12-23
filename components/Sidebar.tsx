"use client";

import { GnMark } from "@/components/gn/gn-mark";
import { MetalRing } from "@/components/ui/MetalRing";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { Mail } from "lucide-react";
import { lockPage } from "@/lib/scrollLock";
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
  "Founders Summit Afterparty": "Summit Afterparty",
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

// Pointing at a section has to last this long before its submenu opens, so a pointer on its way to
// something else opens nothing. Leaving the sidebar gives a little more grace.
const OPEN_DELAY_MS = 90;
const CLOSE_DELAY_MS = 240;

export function Sidebar() {
  const pathname = usePathname();
  // The page a link was just clicked for. The nav shows it on the click, not once it has loaded.
  const [goingTo, setGoingTo] = useState<string | null>(null);
  const [arrivedAt, setArrivedAt] = useState(pathname);
  if (arrivedAt !== pathname) {
    setArrivedAt(pathname);
    setGoingTo(null);
  }
  // Sections opened by pointing at them, on top of the one the current page belongs to. They stay open
  // until the pointer leaves the sidebar: closing one earlier would pull whatever is below it out
  // from under the pointer.
  const [peeked, setPeeked] = useState<string[]>([]);
  const timer = useRef(0);

  function wait(ms: number, then: () => void) {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(then, ms);
  }

  function pointAt(event: PointerEvent, href: string) {
    if (event.pointerType !== "mouse") return;
    wait(OPEN_DELAY_MS, () => setPeeked((open) => (open.includes(href) ? open : [...open, href])));
  }

  return (
    <>
      {/* Desktop: fixed left column */}
      <aside
        style={{ width: SIDEBAR_WIDTH }}
        className="fixed inset-y-0 left-0 z-50 hidden flex-col overflow-hidden border-r border-glass-border bg-ink-deep md:flex"
        onPointerEnter={() => window.clearTimeout(timer.current)}
        onPointerLeave={() => wait(CLOSE_DELAY_MS, () => setPeeked([]))}
      >
        <div className="relative flex h-full flex-col overflow-y-auto px-6 py-8">
          <Link href="/" className="flex items-center self-start">
            <GnMark className="h-11" priority />
          </Link>

          <SidebarNav pathname={goingTo ?? pathname} onGo={setGoingTo} peeked={peeked} onPoint={pointAt} />

          <MetalRing className="mt-8">
            <Link
              href="/contact"
              className="inline-block rounded-full bg-lime px-5 py-2 text-center text-sm font-medium text-ink outline-none hover:bg-[#d7ff66] focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              Start a project
            </Link>
          </MetalRing>

          <div className="flex-1" />

          <div className="flex flex-col gap-3.5 border-t border-glass-border pt-6 text-xs text-fog-dim">
            <a
              href={`mailto:${site.contact.email}`}
              className="-my-2 inline-flex items-center gap-2 py-2 transition-colors duration-200 hover:text-lime active:text-fog"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="truncate">{site.contact.email}</span>
            </a>

            <div className="-my-1 -ml-1 flex items-center">
              {site.socials.map((s) => {
                const Icon = socialIcons[s.label];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-fog-dim transition-[color,background-color] duration-200 hover:bg-glass hover:text-lime active:bg-glass-strong"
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

type SidebarNavProps = {
  pathname: string;
  onGo: (href: string) => void;
  peeked: string[];
  onPoint: (event: PointerEvent, href: string) => void;
};

function SidebarNav({ pathname, onGo, peeked, onPoint }: SidebarNavProps) {
  const nav = useRef<HTMLElement>(null);
  const marker = useRef<HTMLSpanElement>(null);

  // One marker for the whole nav. It slides to the page that was just opened, and simply stays with its
  // link while a submenu above it opens or closes.
  useLayoutEffect(() => {
    const list = nav.current;
    const bar = marker.current;
    if (!list || !bar) return;

    const slideUntil = performance.now() + 400;
    const place = () => {
      const link = list.querySelector<HTMLElement>("a[aria-current]");
      const wasOn = bar.dataset.on === "true";
      bar.dataset.on = String(link !== null);
      if (!link) return;
      const box = link.getBoundingClientRect();
      const y = box.top + box.height / 2 - list.getBoundingClientRect().top;
      const x = link.dataset.level === "sub" ? 16 : 0;
      bar.dataset.slide = String(wasOn && performance.now() < slideUntil);
      bar.style.translate = `${x}px ${y}px`;
    };
    place();
    const watcher = new ResizeObserver(place);
    watcher.observe(list);
    return () => watcher.disconnect();
  }, [pathname]);

  return (
    <nav ref={nav} className="gn-nav relative mt-12 flex flex-col gap-1">
      <span ref={marker} aria-hidden="true" className="gn-nav-marker" />
      {site.nav.map((item) => {
        const subItems = SUBMENUS[item.href];
        const sectionActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
        // A sub-item pointing back at its own section (Work's "All events") never lights up: the
        // parent item already marks that page, so it would double-highlight.
        const current = subItems?.find((sub) => sub.href !== item.href && sub.href === pathname);
        const isOpen = Boolean(subItems) && (sectionActive || peeked.includes(item.href));

        return (
          <div key={item.href} onPointerEnter={(event) => onPoint(event, item.href)}>
            <Link
              href={item.href}
              onNavigate={() => onGo(item.href)}
              // Exactly one link in the nav is current. A page that has no link of its own (a case study
              // outside the short list) is marked by its section.
              aria-current={pathname === item.href ? "page" : sectionActive && !current ? "true" : undefined}
              aria-expanded={subItems ? isOpen : undefined}
              className={`relative flex items-center py-2.5 pl-4 text-[13px] font-medium uppercase tracking-[0.1em] transition-colors duration-150 hover:text-fog active:text-lime ${
                sectionActive ? "text-fog" : "text-fog-dim"
              }`}
            >
              {item.label}
            </Link>

            {subItems && (
              <div className="gn-sub" data-open={isOpen} inert={!isOpen}>
                <div>
                  <ul className="flex flex-col gap-0.5 py-1">
                    {subItems.map((sub) => (
                      <li key={sub.href}>
                        <Link
                          href={sub.href}
                          onNavigate={() => onGo(sub.href)}
                          data-level="sub"
                          aria-current={sub === current ? "page" : undefined}
                          className={`relative block py-1.5 pl-8 text-[11px] uppercase tracking-[0.08em] transition-colors duration-150 hover:text-lime active:text-fog ${
                            sub === current ? "text-lime" : "text-fog-dim"
                          }`}
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}

function MobileTopBar({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  // While the menu is open the page behind it holds still and is out of reach, for fingers, keyboard
  // and screen readers alike. The clean-up gives everything back, however the menu was closed.
  useEffect(() => {
    if (!open) return;
    const releasePage = lockPage();
    const behind = [...document.body.children].filter(
      (element): element is HTMLElement =>
        element instanceof HTMLElement && element !== header.current && !element.inert,
    );
    behind.forEach((element) => (element.inert = true));

    const shut = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      shut();
      button.current?.focus();
    };
    // From 768px up the sidebar takes over and this bar is gone, so its lock has to go with it.
    const desktop = window.matchMedia("(min-width: 768px)");
    document.addEventListener("keydown", onKey);
    window.addEventListener("popstate", shut);
    desktop.addEventListener("change", shut);
    return () => {
      releasePage();
      behind.forEach((element) => (element.inert = false));
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", shut);
      desktop.removeEventListener("change", shut);
    };
  }, [open]);

  return (
    <header ref={header} className="fixed inset-x-0 top-0 z-50 border-b border-glass-border bg-ink md:hidden">
      <div data-open={open} aria-hidden="true" onClick={close} className="gn-sheet-backdrop" />

      <div className="flex items-center justify-between px-6 py-4">
        <Link href="/" className="-my-0.5 flex items-center py-0.5" onClick={close}>
          <GnMark className="h-10" priority />
        </Link>

        <button
          ref={button}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="gn-club-mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="gn-burger-btn -mr-2 flex h-11 w-11 items-center justify-center rounded-full text-fog hover:bg-glass"
        >
          <span aria-hidden className="gn-burger">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      {/* Always mounted so it can fold shut. Folded it is also hidden (.gn-sheet), which keeps its links
          out of the tab order. */}
      <div id="gn-club-mobile-menu" data-open={open} className="gn-sheet [--gn-sheet-top:4.5rem]">
        <div>
          <nav className="flex flex-col px-6 py-3">
            {site.nav.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                aria-current={pathname === item.href ? "page" : undefined}
                style={{ "--i": i } as CSSProperties}
                className={`gn-sheet-item py-3 text-sm font-medium uppercase tracking-[0.12em] ${
                  pathname === item.href || pathname.startsWith(`${item.href}/`)
                    ? "text-lime"
                    : "text-fog-dim hover:text-fog active:text-fog"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="gn-sheet-item pb-2 pt-3" style={{ "--i": site.nav.length } as CSSProperties}>
              <MetalRing>
                <Link
                  href="/contact"
                  onClick={close}
                  className="inline-flex min-h-11 items-center rounded-full bg-lime px-5 text-sm font-medium text-ink outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                >
                  Start a project
                </Link>
              </MetalRing>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
