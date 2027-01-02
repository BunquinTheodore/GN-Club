"use client";

import { Burst } from "@/components/Burst";
import Image from "next/image";
import type { MouseEvent } from "react";
import { services } from "@/lib/services";
import styles from "./Services.module.css";

/**
 * Opening a service closes the one above it, which can pull the pressed heading off the top of the screen in browsers
 * that do not hold the scroll position themselves.
 */
function keepInView({ currentTarget: heading }: MouseEvent<HTMLElement>) {
  requestAnimationFrame(() => {
    const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    if (heading.getBoundingClientRect().top < top) heading.scrollIntoView({ block: "start", behavior: "instant" });
  });
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className={`section ${styles.services}`}>
      <Burst text="kaboom!" />
      <h2 id="services-title" className="display heading">
        what we do
      </h2>
      <div>
        {services.map((service, index) => (
          <details key={service.slug} name="services" open={index === 0} className={styles.service}>
            <summary onClick={keepInView}>{service.title}</summary>
            <div className={styles.detail}>
              <p>{service.blurb}</p>
              <ul>
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className={styles.photos}>
                {service.photos.map((photo) => (
                  <figure key={photo.src}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 600px) 92vw, (max-width: 1100px) 45vw, 30vw"
                    />
                  </figure>
                ))}
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
