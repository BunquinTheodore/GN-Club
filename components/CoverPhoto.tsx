import Image from "next/image";
import { GnMark } from "@/components/gn/gn-mark";

type CoverPhotoProps = {
  alt: string;
  sizes: string;
  /** Faint backdrop behind text: the printed logo is darkened away instead of replaced, so it does not
   * show through the copy. */
  backdrop?: boolean;
};

/**
 * The cover photo (public/hero-cover.jpg, 1640x518) has a low resolution GN Club logo printed into its centre.
 * The inner box always covers the frame at the photo's own ratio, so whatever is placed in it stays on
 * the same spot of the photo at every window size: here, the sharp logo exactly over the printed one.
 * With a clean original of the photo this can go back to a plain <Image>.
 *
 * Fills its nearest positioned ancestor, which must have a height.
 */
export function CoverPhoto({ alt, sizes, backdrop = false }: CoverPhotoProps) {
  return (
    <div className="absolute inset-0 overflow-hidden [container-type:size]">
      <div className="absolute top-1/2 left-1/2 aspect-[1640/518] w-[max(100cqw,317cqh)] -translate-x-1/2 -translate-y-1/2">
        <Image src="/hero-cover.jpg" alt={alt} fill priority fetchPriority="high" sizes={sizes} className="object-cover" />
        {backdrop ? (
          <div className="absolute top-[57.7%] left-1/2 h-[46%] w-[20%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,var(--ink)_55%,transparent)]" />
        ) : (
          <GnMark alt="" priority className="absolute top-[57.7%] left-1/2 h-[17.6%] -translate-x-1/2 -translate-y-1/2" />
        )}
      </div>
    </div>
  );
}
