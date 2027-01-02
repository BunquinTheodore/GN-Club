import { Burst } from "@/components/Burst";
import { faq } from "@/lib/faq";
import styles from "./Faq.module.css";

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className={`section ${styles.faq}`}>
      <Burst text="?!" color="cyan" />
      <h2 id="faq-title" className="display heading">
        ask away
      </h2>
      <div>
        {faq.map(({ question, answer }, index) => (
          <details key={question} open={index === 0} className={styles.question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
