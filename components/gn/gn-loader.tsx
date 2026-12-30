import { preload } from "react-dom";
import "./gn-loader.css";

/**
 * GN loading screen. GN Club uses its original logo (public/brand/gn-club-original-2.png): the frame draws itself
 * while the artwork wipes in over it. FRAME follows the frame in that artwork, so the two line up.
 * Motion and timing live in gn-loader.css. No client JavaScript.
 *
 * Mount it once in the root layout, outside {children}: client-side navigation then never replays it.
 */
const SRC = "/brand/gn-club-original-2.png";
const LOGO = { x: 96, y: 114.5, width: 1834, height: 1304 } as const;
const FRAME = { x: 127, y: 145.5, width: 1772, height: 1242, rx: 106 } as const;
const STOPS = [[0, "#14BED7"], [0.5, "#8FD59C"], [1, "#FAD864"]] as const;

export function GnLoader() {
  // The loader is gone in about a second, so the artwork must not wait in the queue.
  preload(SRC, { as: "image", fetchPriority: "high" });
  const frame = (
    <rect {...FRAME} fill="none" stroke="url(#gn-loader-ink)" strokeWidth={62} pathLength={1} />
  );
  return (
    <div className="gn-loader" aria-hidden="true">
      <div className="gn-loader__logo">
        <svg className="gn-loader__glow gn-loader__glow--wide" viewBox="0 0 2025 1533">{frame}</svg>
        <svg className="gn-loader__glow" viewBox="0 0 2025 1533">{frame}</svg>
        <svg className="gn-loader__frame" viewBox="0 0 2025 1533">
          <defs>
            <linearGradient id="gn-loader-ink" gradientUnits="userSpaceOnUse" x1="96" y1="0" x2="1930" y2="0">
              {STOPS.map(([offset, color]) => <stop key={offset} offset={offset} stopColor={color} />)}
            </linearGradient>
          </defs>
          {frame}
        </svg>
        <svg className="gn-loader__letters" viewBox="0 0 2025 1533"><image href={SRC} {...LOGO} /></svg>
      </div>
    </div>
  );
}
