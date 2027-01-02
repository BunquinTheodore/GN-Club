import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className={`section ${styles.contact}`}>
      <div className={styles.columns}>
        <div className={styles.intro}>
          <Logo sticker alt="GN Club" lazy className={styles.logo} />
          <h2 id="contact-title" className={`display heading ${styles.title}`}>
            let&rsquo;s throw one
          </h2>
          <p>
            Tell us about the event you&rsquo;re planning and we&rsquo;ll come back with a scope, a timeline, and a team
            that runs it end to end.
          </p>
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
        </div>
        <div className={styles.form}>
          <ContactForm />
        </div>
        <Image
          src="/images/crowd/crowd-winners.webp"
          alt=""
          width={2300}
          height={827}
          sizes="(max-width: 860px) 92vw, 42vw"
          className={styles.crowd}
        />
      </div>
    </section>
  );
}
