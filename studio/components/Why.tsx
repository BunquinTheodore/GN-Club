import { Burst } from "@/components/Burst";
import { services } from "@/lib/services";
import styles from "./Why.module.css";

/** Owner-confirmed figures, plus the number of services listed on this page. */
const figures = [
  { value: 4, label: "Years Running" },
  { value: 7, label: "Countries" },
  { value: services.length, label: "Services, One Team" },
];

const reasons = [
  {
    title: "one team, end to end",
    text: "Strategy, build, staffing, AV, and stream all run in house, with a single point of contact.",
  },
  {
    title: "built for communities",
    text: "Formats shaped for communities that live online: tournaments, launches, meetups.",
  },
  {
    title: "straight answers on scope",
    text: "Transparent scoping against your brief and budget. No broker chain, no mystery costs.",
  },
  {
    title: "here and abroad",
    text: "Productions delivered in the Philippines and abroad, across 7 countries.",
  },
];

export function Why() {
  return (
    <section aria-labelledby="why-title" className={`section ${styles.why}`}>
      <Burst text="wham!" color="paper" />
      <h2 id="why-title" className="display heading">
        why gn club
      </h2>
      <ul aria-label="GN Club in numbers" className={styles.figures}>
        {figures.map(({ value, label }) => (
          <li key={label}>
            <b>{value}</b> {label}
          </li>
        ))}
      </ul>
      <ul className={styles.reasons}>
        {reasons.map(({ title, text }) => (
          <li key={title}>
            <h3 className="display">{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

const STRIP_LOGOS = Array.from({ length: 15 }, (_, index) => index * 290 - 230);

/** A band of logos from edge to edge. */
export function LogoStrip() {
  return (
    <svg className={styles.strip} viewBox="0 0 3600 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {STRIP_LOGOS.map((x) => (
        <image key={x} href="/brand/gn-club-sticker.svg" x={x} y="35" width="250" height="180" />
      ))}
    </svg>
  );
}
