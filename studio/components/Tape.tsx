import { Logo } from "@/components/Logo";
import styles from "./Tape.module.css";

const words = ["sino g?", "fun runs", "trading battles", "meetups", "product launches", "pizza parties", "pickleball", "concerts"];

/** The track moves by half its length and starts over, so it holds an even number of rounds, enough for the widest screen. */
const ROUNDS = [0, 1, 2, 3];

export function Tape() {
  return (
    <div className={styles.clip} aria-hidden="true">
      <div className={styles.tape}>
        <div className={styles.track}>
          {ROUNDS.flatMap((round) =>
            words.map((word) => (
              <span key={`${round} ${word}`}>
                {word}
                <Logo />
              </span>
            )),
          )}
        </div>
      </div>
    </div>
  );
}
