import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container" style={{ padding: "6rem 0" }}>
      <h1>Page not found</h1>
      <p>The page you requested is unavailable.</p>
      <Link href="/" style={{ color: "var(--color-accent)", fontWeight: 600 }}>
        Return to home
      </Link>
    </section>
  );
}
