import { useId } from "react";
import { CLUB_PATH, GN_PATH, LOGO_H, LOGO_W } from "@/lib/logo";

/** The original GN Club logo. `running` sends a light around the frame. */
export function Logo({ className, running = false }: { className?: string; running?: boolean }) {
  const id = useId();
  const frame = { x: 6, y: 6, width: LOGO_W - 12, height: LOGO_H - 12, rx: 22 };
  return (
    <svg viewBox={`0 0 ${LOGO_W} ${LOGO_H}`} className={className} role="img" aria-label="GN Club">
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor="#05bee6" />
          <stop offset="0.5" stopColor="#9bea8c" />
          <stop offset="1" stopColor="#fcd323" />
        </linearGradient>
      </defs>
      <rect {...frame} fill="#000" stroke={`url(#${id})`} strokeWidth="12" />
      {running && (
        <rect
          {...frame}
          fill="none"
          stroke="#fff"
          strokeWidth="5"
          strokeLinecap="round"
          pathLength={1000}
          strokeDasharray="90 910"
          className="frame-run"
        />
      )}
      <path d={GN_PATH + CLUB_PATH} fill="#caf14a" fillRule="evenodd" />
    </svg>
  );
}
