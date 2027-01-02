import { getImageProps } from "next/image";
import { Burst } from "@/components/Burst";
import { Logo } from "@/components/Logo";
import { Mosaic } from "@/components/Mosaic";
import { site } from "@/lib/site";
import styles from "./Hero.module.css";

const PHONE = "(max-width: 700px) and (orientation: portrait)";

export function Hero() {
  return (
    <header id="top" className={styles.hero}>
      <Mosaic className={styles.art}>
        <Logo sticker className={styles.logo} />
        <Crowd />
      </Mosaic>
      <div className={styles.say}>
        <Burst text="sino g?" color="sun" />
        <h1 className={`display ${styles.title}`}>events that move your community</h1>
        <div className={styles.row}>
          <p>{site.positioning}</p>
          <div className={styles.buttons}>
            <a className="btn" href="#contact">
              Plan an event
            </a>
            <a className="btn" href="#work">
              See our events
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

/** Phones get a tighter crop with fewer, larger people. */
function Crowd() {
  const phone = getImageProps({ src: "/images/crowd/crowd-phone-art.webp", alt: "", width: 1300, height: 1261, sizes: "101vw" }).props;
  const wide = getImageProps({
    src: "/images/crowd/crowd-wide-art.webp",
    alt: "",
    width: 3000,
    height: 942,
    sizes: "max(100.4vw, 900px)",
    loading: "eager",
    fetchPriority: "high",
  }).props;
  return (
    <picture>
      <source media={PHONE} srcSet={phone.srcSet} sizes={phone.sizes} width={1300} height={1261} />
      <img {...wide} alt="" className={styles.crowd} draggable={false} />
    </picture>
  );
}
