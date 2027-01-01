import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/motion";

export function Footer() {
  return (
    <footer className="px-2.5 pb-3 pt-24 sm:px-3 md:pt-32">
      <div className="grain relative overflow-hidden rounded-panel bg-ink px-6 pb-8 pt-14 text-white md:px-12 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Reveal>
            <p className="text-lg font-semibold tracking-tight">
              {site.name}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">{site.bioShort}</p>
          </Reveal>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:justify-items-end">
            <Reveal delay={0.05}>
              <div>
                <p className="text-sm text-white/50">Menu</p>
                <ul className="mt-4 space-y-2.5">
                  {site.nav.map((item) => (
                    <li key={item.href}>
                      <a href={item.href} className="text-sm font-medium text-white transition-opacity hover:opacity-60">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div>
                <p className="text-sm text-white/50">Socials</p>
                <ul className="mt-4 space-y-2.5">
                  {site.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 text-sm font-medium text-white transition-opacity hover:opacity-60"
                      >
                        {social.label}
                        <ArrowUpRight aria-hidden className="size-3.5 text-white/40" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div>
                <p className="text-sm text-white/50">Elsewhere</p>
                <ul className="mt-4 space-y-2.5">
                  <li>
                    <a
                      href={site.mainSite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-sm font-medium text-white transition-opacity hover:opacity-60"
                    >
                      gnclubs.events
                      <ArrowUpRight aria-hidden className="size-3.5 text-white/40" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${site.contact.email}`}
                      className="text-sm font-medium text-white transition-opacity hover:opacity-60"
                    >
                      Email us
                    </a>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-16 select-none text-[clamp(4rem,14vw,13rem)] font-semibold leading-[0.85] tracking-[-0.05em] text-white/95 md:mt-24">
            {site.name}
            
            <span className="text-white/40"> {site.suffix}.</span>
          </p>
        </Reveal>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-white/50 sm:flex-row sm:items-center sm:justify-between md:mt-14">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Manila, Philippines</p>
        </div>
      </div>
    </footer>
  );
}
