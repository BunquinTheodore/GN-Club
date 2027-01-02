import { site } from "@/lib/site";
import { LogoStage } from "@/components/LogoStage";

export function Footer() {
  return (
    <footer className="bg-black">
      <LogoStage className="min-h-[70svh]" logoClassName="my-16 w-[min(72vw,44rem,70svh)] min-w-52" />
      <div className="wrap flex flex-col gap-6 py-10 font-bold md:flex-row md:items-center md:justify-between">
        <ul className="flex flex-wrap gap-x-6">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 min-w-11 items-center hover:text-lime">
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <a href={site.mainSite} className="inline-flex min-h-11 min-w-11 items-center hover:text-lime">
              gnclubs.events
            </a>
          </li>
        </ul>
        <p className="text-white/70">
          © {new Date().getFullYear()} {site.name}, Manila, Philippines
        </p>
      </div>
    </footer>
  );
}
