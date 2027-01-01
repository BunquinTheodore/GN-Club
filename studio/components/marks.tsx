import Image from "next/image";
import { Plus } from "lucide-react";

/** The section label used throughout the page. */
export function SectionTag({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`text-sm font-medium tracking-tight ${dark ? "text-white" : "text-ink"}`}>
      {children}
    </p>
  );
}

/** Bare "+" crosshair marks scattered over panels, like the original's. */
export function PlusMark({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return (
    <Plus
      aria-hidden
      className={`pointer-events-none absolute size-4 ${dark ? "text-white/40" : "text-ink/30"} ${className}`}
      strokeWidth={1.5}
    />
  );
}

/** Black pill button. */
export function PillLink({
  href,
  children,
  dark = false,
  external = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  dark?: boolean;
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex h-11 shrink-0 items-center gap-3 whitespace-nowrap rounded-full px-6 text-sm font-medium transition-colors ${
        dark ? "bg-white text-ink hover:bg-lime" : "bg-ink text-white hover:bg-ink-soft"
      } ${className}`}
    >
      {children}
    </a>
  );
}

/** The rounded person card: photo tile + role + name + a pill action. */
export function PersonCard({
  photo,
  name,
  role,
  action,
  href,
  external = false,
}: {
  photo: string;
  name: string;
  role: string;
  action: string;
  href: string;
  external?: boolean;
}) {
  return (
    <div className="flex items-stretch gap-3">
      <div className="relative w-24 shrink-0 overflow-hidden rounded-2xl sm:w-28">
        <Image src={photo} alt={name} fill sizes="112px" className="object-cover" />
      </div>
      <div className="flex min-w-44 flex-col justify-between gap-4 rounded-2xl bg-card p-5">
        <div>
          <p className="text-[13px] font-medium leading-tight text-ink">{role}</p>
          <p className="mt-0.5 text-[13px] text-sub">at GN Club</p>
        </div>
        <div>
          <p className="mb-3 text-lg font-medium leading-tight tracking-tight">{name}</p>
          <PillLink href={href} external={external} className="h-9 pl-4 text-[13px]">
            {action}
          </PillLink>
        </div>
      </div>
    </div>
  );
}
