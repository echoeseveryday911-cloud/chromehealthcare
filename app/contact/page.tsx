import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm/EnquiryForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send an enquiry to Chrome Healthcare Ltd and speak with a care advisor.",
  openGraph: {
    title: "Contact Chrome Healthcare Ltd",
    description: "Get service guidance, availability, and next-step support.",
  },
};

export default function ContactPage() {
  return (
    <section className={`${styles.page} container`}>
      <header data-reveal>
        <h1>Care enquiry</h1>
        <p>Share your needs and we will recommend the right support pathway.</p>
      </header>
      <div className={styles.grid}>
        <div data-reveal="left">
          <EnquiryForm />
        </div>
        <article className={styles.details} data-reveal="right">
          <h2>Contact details</h2>
          <p>Email: hello@chromehealthcare.co.uk</p>
          <p>Phone: +44 20 8000 1122</p>
          <p>Hours: Mon-Fri 8:00-18:00</p>
          <iframe
            title="Chrome Healthcare office map"
            src="https://www.google.com/maps?q=London&output=embed"
            loading="lazy"
          />
        </article>
      </div>
    </section>
  );
}
