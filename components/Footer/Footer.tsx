import Link from "next/link";
import styles from "./Footer.module.css";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <article>
          <h3>Chrome Healthcare Ltd</h3>
          <p>
            Person-centred care services that protect dignity, independence, and wellbeing in
            every visit.
          </p>
        </article>
        <article>
          <h3>Explore</h3>
          <ul>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/services">Services</Link>
            </li>
            <li>
              <Link href="/registration">Registration</Link>
            </li>
            <li>
              <Link href="/contact">Enquiry</Link>
            </li>
          </ul>
        </article>
        <article>
          <h3>Contact</h3>
          <ul>
            <li>hello@chromehealthcare.co.uk</li>
            <li>+44 20 8000 1122</li>
            <li>42 Mill Court, London, UK</li>
          </ul>
        </article>
        <article>
          <h3>Follow</h3>
          <div className={styles.socials}>
            <a href="#" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 8h4v10H6zM8 4a2 2 0 110 4 2 2 0 010-4zm4 4h4v1.6h.1c.6-1.1 2-1.8 3.6-1.8 3.8 0 4.3 2.3 4.3 5.6V18h-4v-3.9c0-1.5-.1-2.8-1.8-2.8s-2.1 1.3-2.1 2.7V18h-4z" />
              </svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 8h3V4h-3c-3.2 0-5 1.8-5 5v3H6v4h3v4h4v-4h3.2l.8-4H13V9.3c0-.8.4-1.3 1-1.3z" />
              </svg>
            </a>
          </div>
        </article>
      </div>
      <p className={styles.copy}>© {year} Chrome Healthcare Ltd. All rights reserved.</p>
    </footer>
  );
}
