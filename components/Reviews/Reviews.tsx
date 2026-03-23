"use client";

import { useState } from "react";
import styles from "./Reviews.module.css";

const reviews = [
  { name: "Nadia M.", quote: "The carers are calm, reliable, and always respectful of our routines." },
  { name: "Thomas R.", quote: "Communication is excellent. We always know what support has been delivered." },
  { name: "Olive P.", quote: "A genuinely compassionate team that helped my mother recover confidence." },
];

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const prev = () => setIndex((value) => (value === 0 ? reviews.length - 1 : value - 1));
  const next = () => setIndex((value) => (value === reviews.length - 1 ? 0 : value + 1));

  return (
    <section className={`${styles.section} container`} data-reveal>
      <h2>Family reviews</h2>
      <div className={styles.slider}>
        <article key={reviews[index].name} className={styles.card}>
          <p>{reviews[index].quote}</p>
          <strong>{reviews[index].name}</strong>
        </article>
        <div className={styles.controls}>
          <button type="button" onClick={prev} aria-label="Previous review">
            Previous
          </button>
          <button type="button" onClick={next} aria-label="Next review">
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
