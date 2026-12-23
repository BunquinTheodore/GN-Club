import type { ReactNode } from "react";
import { DuotoneImage } from "./DuotoneImage";

type AlternatingRowProps = {
  image: string;
  alt: string;
  reverse?: boolean;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  imagePosition?: string;
};

export function AlternatingRow({
  image,
  alt,
  reverse,
  eyebrow,
  title,
  children,
  imagePosition,
}: AlternatingRowProps) {
  return (
    <div
      className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${reverse ? "md:[&>*:first-child]:order-2" : ""}`}
    >
      <div className="relative h-72 overflow-hidden rounded-2xl md:h-[460px]">
        <DuotoneImage src={image} alt={alt} position={imagePosition} />
      </div>

      <div>
        {eyebrow ? <p className="text-sm font-medium text-fog-dim">{eyebrow}</p> : null}
        <h2 className="text-balance font-display text-3xl tracking-tight text-fog sm:text-4xl">{title}</h2>
        <div className="mt-4 max-w-[62ch] space-y-4 text-base leading-relaxed text-fog-dim">{children}</div>
      </div>
    </div>
  );
}
