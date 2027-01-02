/* eslint-disable @next/next/no-img-element -- an SVG gains nothing from the image service */
type LogoProps = {
  className?: string;
  /** Leave empty where the logo is decoration or its link already has a name. */
  alt?: string;
  /** The version with a white cut-out edge. */
  sticker?: boolean;
  lazy?: boolean;
};

/** The original GN Club artwork in its frame, as a vector. */
export function Logo({ className, alt = "", sticker = false, lazy = false }: LogoProps) {
  const [src, width, height] = sticker
    ? ["/brand/gn-club-sticker.svg", 1284, 938]
    : ["/brand/gn-club-logo.svg", 1240, 894];
  return <img src={String(src)} width={width} height={height} alt={alt} className={className} loading={lazy ? "lazy" : undefined} draggable={false} />;
}
