import { Burst } from "@/components/Burst";
import { EventCard } from "@/components/EventCard";
import { featuredEvents, features, moreEvents } from "@/lib/portfolio";
import styles from "./Work.module.css";

/** The paper colour of each poster on the wall. */
const COLORS = ["lime", "pink", "cyan", "sun", "lime", "lime", "pink", "cyan", "sun", "lime", "pink", "cyan"];

/** The last photo takes the full width on narrow screens. */
const LAST = "(max-width: 900px) 92vw, 30vw";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className={`section ${styles.work}`}>
      <Burst text="pow!" color="cyan" />
      <h2 id="work-title" className="display heading">
        we threw these
      </h2>
      <p className={styles.hint}>Tap any photo to turn it into a gig poster.</p>
      {features.map((feature) => (
        <div key={feature.title} className={styles.feature}>
          <h3 className={`display ${styles.subhead}`}>{feature.title}</h3>
          <p>{feature.text}</p>
          <ul className={feature.photos.length === 2 ? styles.two : styles.three}>
            {feature.photos.map((photo, index) => (
              <li key={photo.image}>
                <EventCard
                  event={photo}
                  color={`var(--${COLORS[(index + 2) % COLORS.length]})`}
                  large
                  // The tall first picture of three is cut from a wide file, which has to be larger than its box.
                  sizes={feature.photos.length === 3 && index === 0 ? "(max-width: 700px) 100vw, 80vw" : undefined}
                />
              </li>
            ))}
          </ul>
        </div>
      ))}
      <h3 className={`display ${styles.subhead}`}>from manila to amsterdam</h3>
      <ul className={styles.wall}>
        {featuredEvents.map((event, index) => (
          <li key={event.title}>
            <EventCard event={event} color={`var(--${COLORS[index % COLORS.length]})`} large={index < 2} sizes={index === featuredEvents.length - 1 ? LAST : undefined} />
          </li>
        ))}
      </ul>
      <h3 className={`display ${styles.subhead}`}>and there’s more</h3>
      <ul className={styles.more}>
        {moreEvents.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  );
}
