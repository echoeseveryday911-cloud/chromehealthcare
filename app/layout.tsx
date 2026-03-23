import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import ScrollToTop from "@/components/ScrollToTop/ScrollToTop";
import RevealProvider from "@/components/ScrollReveal/RevealProvider";
import QuickCall from "@/components/QuickCall/QuickCall";
import styles from "./layout.module.css";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chromehealthcare.example"),
  title: {
    default: "Chrome Healthcare Ltd",
    template: "%s | Chrome Healthcare Ltd",
  },
  description:
    "Chrome Healthcare Ltd delivers person-centred home and specialist care with compassionate professionals and clear clinical standards.",
  openGraph: {
    title: "Chrome Healthcare Ltd",
    description:
      "Trusted care services with CQC-rated good standards, tailored plans, and fast enquiry support.",
    url: "https://chromehealthcare.example",
    siteName: "Chrome Healthcare Ltd",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <div className={styles.shell}>
          <RevealProvider />
          <Navbar />
          <main id="main-content" className={styles.main}>
            {children}
          </main>
          <Footer />
        </div>
        <QuickCall />
        <ScrollToTop />
      </body>
    </html>
  );
}
