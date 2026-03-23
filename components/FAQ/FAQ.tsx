"use client";

import { useState } from "react";
import styles from "./FAQ.module.css";

const items = [
  {
    q: "How quickly can care start?",
    a: "After assessment, urgent starts can often begin within 24-72 hours depending on location and needs.",
  },
  {
    q: "Do you provide dementia care?",
    a: "Yes. We provide dementia-informed support plans with continuity-focused staffing where possible.",
  },
  {
    q: "How is quality monitored?",
    a: "We run regular supervision, care plan reviews, and family feedback checks to maintain high standards.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className={`${styles.section} container`} data-reveal>
      <h2>Frequently asked questions</h2>
      <div className={styles.list}>
        {items.map((item, index) => {
          const expanded = open === index;
          return (
            <article key={item.q} className={styles.item}>
              <button
                type="button"
                className={styles.trigger}
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? null : index)}
              >
                {item.q}
                <span className={`${styles.icon} ${expanded ? styles.iconOpen : ""}`}>⌄</span>
              </button>
              <div className={`${styles.panel} ${expanded ? styles.panelOpen : ""}`}>
                <p>{item.a}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
