import { clients } from "@/lib/clients";
import styles from "./SeenWith.module.css";

export function SeenWith() {
  return (
    <section aria-labelledby="seen-title" className={`section ${styles.seen}`}>
      <h2 id="seen-title" className={`display ${styles.title}`}>
        seen with
      </h2>
      <ul className={`display ${styles.names}`}>
        {clients.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  );
}
