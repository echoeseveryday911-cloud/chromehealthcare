import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Chrome Healthcare's values, standards, and care team.",
  openGraph: {
    title: "About Chrome Healthcare Ltd",
    description: "Our mission, values, and quality commitments.",
  },
};

export default function AboutPage() {
  return (
    <section className={`${styles.page} container`}>
      <header data-reveal>
        <h1>Built on trust, delivered with consistency.</h1>
        <p>
          Chrome Healthcare Ltd was founded to raise the standard of home care through clear
          processes, stable teams, and compassionate daily support.
        </p>
      </header>
      <div className={styles.grid}>
        <article data-reveal="left">
          <h2>Our mission</h2>
          <p>Help people stay safe, independent, and respected in their own homes.</p>
        </article>
        <article data-reveal="right">
          <h2>Our standards</h2>
          <p>
            We follow robust safeguarding, medication, and communication procedures backed by
            regular supervision.
          </p>
        </article>
      </div>
    </section>
  );
}
