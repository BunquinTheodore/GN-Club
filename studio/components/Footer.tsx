import { site } from "@/lib/site";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="bg-black px-4 pb-8 pt-16 md:px-8 md:pt-24">
      <Logo running className="mx-auto h-auto w-full max-w-4xl" />
      <div className="mt-12 flex flex-col gap-6 font-bold md:flex-row md:items-center md:justify-between">
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-lime">
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <a href={site.mainSite} className="hover:text-lime">
              gnclubs.events
            </a>
          </li>
        </ul>
        <p className="text-white/60">
          © {new Date().getFullYear()} {site.name}, Manila, Philippines
        </p>
      </div>
    </footer>
  );
}
