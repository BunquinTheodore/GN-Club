import Image from "next/image";
import "./gn-mark.css";

interface GnMarkProps {
  /** Pass "" when the name is written next to the mark. */
  alt?: string;
  /** Set the height here (for example "h-10"); the width follows the artwork. */
  className?: string;
  priority?: boolean;
}

/** The original GN Club logo, with the large "CLUB". The same component ships on all five GN sites; only the file and the name differ. */
export function GnMark({ alt = "GN Club", className = "", priority = false }: GnMarkProps) {
  return <Image src="/brand/gn-club-original-2.png" alt={alt} width={374} height={266} priority={priority} unoptimized className={`gn-mark ${className}`} />;
}
