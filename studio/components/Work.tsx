import { EventCard } from "@/components/EventCard";
import { featuredEvents, moreEvents } from "@/lib/portfolio";
import styles from "./Work.module.css";

/** The paper colour of each poster on the wall. */
const COLORS = ["lime", "pink", "cyan", "sun", "lime", "lime", "pink", "cyan", "sun", "lime", "pink", "cyan"];

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className={`section ${styles.work}`}>
      <h2 id="work-title" className="display heading">
        we threw these
      </h2>
      <p className={styles.hint}>Tap any photo to turn it into a gig poster.</p>
      <ul className={styles.wall}>
        {featuredEvents.map((event, index) => (
          <li key={event.title}>
            <EventCard event={event} color={`var(--${COLORS[index % COLORS.length]})`} large={index < 2} />
          </li>
        ))}
      </ul>
      <h3 className={`display ${styles.moreTitle}`}>and there&rsquo;s more</h3>
      <ul className={styles.more}>
        {moreEvents.map((title) => (
          <li key={title}>{title}</li>
        ))}
      </ul>
    </section>
  );
}
