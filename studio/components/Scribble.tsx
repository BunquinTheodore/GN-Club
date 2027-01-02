"use client";

import { useEffect, useRef, useState } from "react";
import { Gochi_Hand } from "next/font/google";
import Image from "next/image";
import styles from "./Scribble.module.css";

const hand = Gochi_Hand({ subsets: ["latin"], weight: "400" });

/** The drawing space of the photo and its doodles. */
const WIDTH = 2576;
const HEIGHT = 1448;

const LABELS = [
  { x: 372, y: 700, turn: -12, size: 92, lines: ["lead", "vocals"] },
  { x: 912, y: 214, turn: -16, size: 86, lines: ["backup dancers"] },
  { x: 1772, y: 286, turn: -8, size: 92, lines: ["judges"] },
  { x: 420, y: 1108, turn: -8, size: 110, lines: ["DJ"] },
];

/** The karaoke photo, with doodles that draw themselves over it. */
export function Scribble() {
  const section = useRef<HTMLElement>(null);
  // The drawings are asked for only once they are in view, so the visitor sees them being drawn.
  const [shown, setShown] = useState(false);
  // The labels wait for the drawings, so a slow connection cannot name people before they are drawn.
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const watching = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        watching.disconnect();
      },
      { threshold: 0.15 },
    );
    if (section.current) watching.observe(section.current);
    return () => watching.disconnect();
  }, []);

  return (
    <section ref={section} id="scribble" aria-label="Karaoke night" className={styles.scribble}>
      <div className={styles.pad}>
        <div>
          <Image
            src="/scribble/karaoke.jpg"
            alt="Friends around a bar table at karaoke: one screaming into the mic, two with their hands up, two cheering, and a DJ in front"
            width={1900}
            height={1068}
            sizes="(max-width: 700px) 185vw, 100vw"
          />
          {shown && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element -- an animated drawing, not a photo to resize */}
              <img src="/scribble/doodles.svg" alt="" width={WIDTH} height={HEIGHT} onLoad={() => setDrawn(true)} />
              {drawn && (
                <svg className={`${styles.labels} ${hand.className}`} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
                  {LABELS.map(({ x, y, turn, size, lines }) => (
                    <text key={lines[0]} transform={`rotate(${turn} ${x} ${y})`} fontSize={size}>
                      {lines.map((line, index) => (
                        <tspan key={line} x={x} y={y + index * size * 0.9}>
                          {line}
                        </tspan>
                      ))}
                    </text>
                  ))}
                </svg>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
