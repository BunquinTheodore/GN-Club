"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import type { EventPhoto } from "@/lib/portfolio";
import styles from "./Work.module.css";

const LARGE = "(max-width: 520px) 92vw, 46vw";
const SMALL = "(max-width: 900px) 46vw, 30vw";

type Props = {
  /** With no title there is no caption, and the label names the button instead. */
  event: Partial<EventPhoto> & { image: string; label?: string };
  color: string;
  large: boolean;
  /** For a picture shown wider than its size class, so a big enough file is asked for. */
  sizes?: string;
};

/** A photo with its poster version underneath. Pressing it fades the photo away. */
export function EventCard({ event, color, large, sizes: wider }: Props) {
  const [poster, setPoster] = useState(false);
  // The poster is a second picture that most visitors never open, so it waits until a pointer or the keyboard arrives.
  const [wanted, setWanted] = useState(false);
  const want = () => setWanted(true);
  const sizes = wider ?? (large ? LARGE : SMALL);
  const file = `/images/events/${event.image}`;

  return (
    <button
      type="button"
      className={styles.event}
      aria-pressed={poster}
      aria-label={event.label}
      onPointerEnter={want}
      onPointerDown={want}
      onFocus={want}
      onClick={() => {
        want();
        setPoster((shown) => !shown);
      }}
      style={{ "--color": color } as CSSProperties}
    >
      <span className={styles.photo}>
        {wanted && <Image src={`${file}-poster.png`} alt="" fill sizes={sizes} loading="eager" className={styles.poster} />}
        <Image src={`${file}.jpg`} alt="" fill sizes={sizes} className={styles.picture} />
      </span>
      {event.title && (
        <>
          <span className={styles.name}>{event.title}</span>
          <span className={styles.kind}>{event.kind}</span>
        </>
      )}
    </button>
  );
}
