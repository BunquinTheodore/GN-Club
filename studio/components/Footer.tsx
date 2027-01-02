import { site } from "@/lib/site";
import styles from "./Footer.module.css";

/** The colours of the logo's frame, one rounded frame inside the other. */
const frames = [
  { x: 80, y: -10, width: 1440, height: 640, fill: "#fcd321" },
  { x: 180, y: 9, width: 1240, height: 602, fill: "#c9f24c" },
  { x: 270, y: 27, width: 1060, height: 566, fill: "#8ceb9c" },
  { x: 350, y: 43, width: 900, height: 534, fill: "#3be7e5" },
  { x: 415, y: 56, width: 770, height: 508, fill: "#06bee8" },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <svg className={styles.frames} viewBox="0 0 1600 620" preserveAspectRatio="xMidYMid slice" role="img" aria-label="GN Club">
        {frames.map((frame) => (
          <rect key={frame.x} rx="62" {...frame} />
        ))}
        <image href="/brand/gn-club-logo.svg" x="465" y="68" width="670" height="483" />
      </svg>
      <div className={styles.line}>
        <ul>
          {site.socials.map(({ label, href }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href={site.mainSite}>gnclubs.events</a>
          </li>
        </ul>
        <p>
          © {new Date().getFullYear()} {site.name}, Manila, Philippines
        </p>
      </div>
    </footer>
  );
}
