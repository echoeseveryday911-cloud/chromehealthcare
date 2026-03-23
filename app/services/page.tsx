import type { Metadata } from "next";
import ServiceGrid from "@/components/ServiceGrid/ServiceGrid";
import FAQ from "@/components/FAQ/FAQ";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore detailed care services from companionship to specialist dementia support.",
  openGraph: {
    title: "Care Services | Chrome Healthcare Ltd",
    description: "Detailed, flexible support plans tailored to clinical and lifestyle needs.",
  },
};

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <section className={`${styles.hero} container`} data-reveal>
        <h1>Services tailored to every stage of support.</h1>
        <p>
          From short-term recovery to ongoing personal care, each service is delivered through a
          structured plan and reviewed outcomes.
        </p>
      </section>
      <ServiceGrid />
      <FAQ />
    </div>
  );
}
