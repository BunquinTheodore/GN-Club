import { Burst } from "@/components/Burst";
import Image from "next/image";
import { team } from "@/lib/team";
import styles from "./Crew.module.css";

export function Crew() {
  return (
    <section id="team" aria-labelledby="crew-title" className={`section ${styles.crew}`}>
      <Burst text="zap!" color="pink" />
      <h2 id="crew-title" className="display heading">
        the crew
      </h2>
      <ul className={styles.people}>
        {team.map(({ name, role, photo, width, height }) => (
          <li key={name}>
            <Image src={photo} alt="" width={width} height={height} sizes="(max-width: 760px) 360px, 31vw" />
            <h3 className={styles.name}>{name}</h3>
            <p className={styles.role}>{role}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
