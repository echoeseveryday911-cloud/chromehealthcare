import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`${styles.grid} container`}>
        <div className={styles.content}>
          <p className={styles.kicker}>CQC Rated Good</p>
          <h1>Compassionate care at home, designed around real life.</h1>
          <p>
            Chrome Healthcare Ltd supports adults and families with person-centred care plans,
            trusted carers, and responsive care coordination every day of the week.
          </p>
          <div className={styles.actions}>
            <Link href="/registration" className={styles.primary}>
              Start Registration
            </Link>
            <Link href="/contact" className={styles.secondary}>
              Make an Enquiry
            </Link>
          </div>
        </div>
        <figure className={styles.media} aria-label="Professional home care visit">
          <Image
            src="https://picsum.photos/seed/chrome-care-hero/960/1100"
            alt="A professional care worker supporting an older adult in a bright home setting"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 48vw"
          />
        </figure>
      </div>
    </section>
  );
}
