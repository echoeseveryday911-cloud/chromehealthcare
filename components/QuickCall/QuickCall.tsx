import styles from "./QuickCall.module.css";

export default function QuickCall() {
  return (
    <a className={styles.button} href="tel:+442080001122" aria-label="Call Chrome Healthcare">
      Call Us
    </a>
  );
}
