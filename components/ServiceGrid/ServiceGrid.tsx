import styles from "./ServiceGrid.module.css";

const services = [
  "Domiciliary care visits",
  "Personal care support",
  "Companionship and wellbeing",
  "Medication prompting",
  "Dementia-informed care",
  "Respite and family relief",
];

export default function ServiceGrid() {
  return (
    <section className={`${styles.section} container`}>
      <header data-reveal>
        <h2>Detailed care services</h2>
        <p>Every plan starts with an assessment, then we tailor support around routines and goals.</p>
      </header>
      <div className={styles.grid}>
        {services.map((service, index) => (
          <article key={service} className={styles.card} data-reveal="scale" style={{ transitionDelay: `${index * 110}ms` }}>
            <h3>{service}</h3>
            <p>
              Structured, compassionate support delivered by trained carers with clear communication
              and regular review points.
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
