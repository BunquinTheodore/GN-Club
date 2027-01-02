import { site } from "@/lib/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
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
          © {new Date().getFullYear()} {site.name}, Manila, Philippines. Design concept, not the live site.
        </p>
      </div>
    </footer>
  );
}
