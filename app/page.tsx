import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero/Hero";
import CqcBadge from "@/components/CqcBadge/CqcBadge";
import ServiceGrid from "@/components/ServiceGrid/ServiceGrid";
import Reviews from "@/components/Reviews/Reviews";
import FAQ from "@/components/FAQ/FAQ";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Home",
  description: "Compassionate home care services with CQC-rated good standards.",
  openGraph: {
    title: "Chrome Healthcare Ltd Home",
    description: "Explore trusted care services and start your registration.",
  },
};

export default function Home() {
  return (
    <div className={styles.page}>
      <Hero />
      <CqcBadge />
      <ServiceGrid />
      <section className={`${styles.split} container`} data-reveal>
        <div>
          <h2>Why families choose Chrome Healthcare</h2>
          <p>
            We combine clinical discipline with deeply human support. Plans are reviewed regularly
            and adapted quickly as needs change.
          </p>
        </div>
        <div className={styles.stats}>
          <article><strong>96%</strong><span>Family satisfaction score</span></article>
          <article><strong>24/7</strong><span>On-call coordination line</span></article>
          <article><strong>Good</strong><span>CQC published rating</span></article>
        </div>
      </section>
      <Reviews />
      <FAQ />
      <section className={`${styles.cta} container`} data-reveal>
        <h2>Ready to discuss support for your family?</h2>
        <div>
          <Link href="/registration" className={styles.primary}>Register now</Link>
          <Link href="/contact" className={styles.secondary}>Speak to an advisor</Link>
        </div>
      </section>
    </div>
  );
}
