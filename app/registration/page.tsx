import type { Metadata } from "next";
import RegistrationForm from "@/components/RegistrationForm/RegistrationForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Registration",
  description: "Register care needs and start a tailored assessment with Chrome Healthcare Ltd.",
  openGraph: {
    title: "Care Registration | Chrome Healthcare Ltd",
    description: "Submit your details for a personalised care planning call.",
  },
};

export default function RegistrationPage() {
  return (
    <section className={`${styles.page} container`}>
      <header data-reveal>
        <h1>Registration</h1>
        <p>
          Complete the form below and our intake coordinator will call to confirm requirements and
          arrange assessment.
        </p>
      </header>
      <div data-reveal="scale">
        <RegistrationForm />
      </div>
    </section>
  );
}
