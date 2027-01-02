"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import type { EventPhoto } from "@/lib/portfolio";
import styles from "./Work.module.css";

const LARGE = "(max-width: 520px) 92vw, 46vw";
const SMALL = "(max-width: 900px) 46vw, 30vw";

/** A photo with its poster version underneath. Pressing it fades the photo away. */
export function EventCard({ event, color, large }: { event: EventPhoto; color: string; large: boolean }) {
  const [poster, setPoster] = useState(false);
  const sizes = large ? LARGE : SMALL;
  const file = `/images/events/${event.image}`;

  return (
    <button
      type="button"
      className={styles.event}
      aria-pressed={poster}
      onClick={() => setPoster((shown) => !shown)}
      style={{ "--color": color } as CSSProperties}
    >
      <span className={styles.photo}>
        <Image src={`${file}-poster.png`} alt="" fill sizes={sizes} className={styles.poster} />
        <Image src={`${file}.jpg`} alt="" fill sizes={sizes} className={styles.picture} />
      </span>
      <span className={styles.name}>{event.title}</span>
      <span className={styles.kind}>{event.kind}</span>
    </button>
  );
}
