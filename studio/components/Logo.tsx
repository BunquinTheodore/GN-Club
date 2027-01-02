import { useId } from "react";
import { CLUB_PATH, GN_PATH, LOGO_H, LOGO_W } from "@/lib/logo";

/** The original GN Club logo. */
export function Logo({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox={`0 0 ${LOGO_W} ${LOGO_H}`} className={className} role="img" aria-label="GN Club">
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor="#05bee6" />
          <stop offset="0.5" stopColor="#9bea8c" />
          <stop offset="1" stopColor="#fcd323" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width={LOGO_W - 12} height={LOGO_H - 12} rx="22" fill="#000" stroke={`url(#${id})`} strokeWidth="12" />
      <path d={GN_PATH + CLUB_PATH} fill="#caf14a" fillRule="evenodd" />
    </svg>
  );
}
