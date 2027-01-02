import Image from "next/image";
import { ContactForm } from "@/components/ContactForm";
import { Logo } from "@/components/Logo";
import { site } from "@/lib/site";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className={styles.contact}>
      <div className={styles.columns}>
        <div className={styles.intro}>
          <h2 id="contact-title" className={styles.title}>
            let&rsquo;s <br />
            throw one
          </h2>
          <p>
            Tell us about the event you&rsquo;re planning and we&rsquo;ll come back with a scope, a timeline, and a team
            that runs it end to end.
          </p>
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
          <Logo sticker alt="GN Club" lazy className={styles.logo} />
        </div>
        <div className={styles.form}>
          <ContactForm />
        </div>
      </div>
      <Image
        src="/images/crowd/crowd-winners-lime.webp"
        alt=""
        width={2268}
        height={827}
        sizes="(max-width: 700px) 150vw, 100vw"
        className={styles.crowd}
      />
    </section>
  );
}
