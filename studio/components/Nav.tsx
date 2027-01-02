import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";
import styles from "./Nav.module.css";

export function Nav() {
  return (
    <nav aria-label="Main" className={styles.nav}>
      <a href="#top" aria-label="GN Club home" className={styles.home}>
        <Logo />
      </a>
      {site.nav.map((link) => (
        <a key={link.href} href={link.href}>
          {link.label}
        </a>
      ))}
    </nav>
  );
}
