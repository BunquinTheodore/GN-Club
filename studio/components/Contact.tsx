import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className={`section ${styles.contact}`}>
      <h2 id="contact-title" className="display heading">
        let&rsquo;s throw one
      </h2>
      <div className={styles.columns}>
        <div className={styles.intro}>
          <p>
            Tell us about the event you&rsquo;re planning and we&rsquo;ll come back with a scope, a timeline, and a team
            that runs it end to end.
          </p>
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
        </div>
        <ContactForm />
      </div>
      <Image
        src="/images/crowd/crowd-winners.webp"
        alt=""
        width={2300}
        height={827}
        sizes="max(900px, 103vw)"
        className={styles.crowd}
      />
    </section>
  );
}
