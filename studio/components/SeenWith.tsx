import Image from "next/image";
import { clients } from "@/lib/clients";
import styles from "./SeenWith.module.css";

export function SeenWith() {
  return (
    <section aria-labelledby="seen-title" className={`section ${styles.seen}`}>
      <h2 id="seen-title" className={`display ${styles.title}`}>
        seen with
      </h2>
      <ul className={styles.wall}>
        {clients.map(({ name, logo }) => (
          <li key={name}>
            {logo ? (
              <Image src={logo} alt={name} width={240} height={240} className={styles.logo} />
            ) : (
              <span className="display">{name}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
