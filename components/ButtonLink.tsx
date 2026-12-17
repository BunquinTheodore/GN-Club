import Link from "next/link";
import type { ReactNode } from "react";

import { MetalRing } from "@/components/ui/MetalRing";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
};

const styles = {
  solid: "border-lime bg-lime text-ink hover:border-[#d7ff66] hover:bg-[#d7ff66]",
  outline: "border-fog/30 text-fog hover:border-fog hover:bg-fog/10",
};

export function ButtonLink({ href, children, variant = "solid" }: ButtonLinkProps) {
  return (
    <MetalRing>
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center rounded-full border px-6 text-sm font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-ink ${styles[variant]}`}
    >
      {children}
    </Link>
    </MetalRing>
  );
}
