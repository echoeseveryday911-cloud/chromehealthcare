import styles from "./CqcBadge.module.css";

export default function CqcBadge() {
  return (
    <section className={`${styles.section} container`} data-reveal>
      <article className={styles.card}>
        <p className={styles.label}>Regulatory Status</p>
        <h2>CQC Rating: Good</h2>
        <p>
          Our services are aligned with the Care Quality Commission standards for safety,
          effectiveness, and person-centred support.
        </p>
      </article>
    </section>
  );
}
