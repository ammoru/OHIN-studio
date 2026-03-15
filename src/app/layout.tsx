import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OHIN Studio | Social Games and Digital Solutions",
  description:
    "OHIN Studio builds modern social mobile experiences and digital solutions. Explore DuoDare and our upcoming products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="site-bg" />
        <header className="site-header">
          <Link href="/" className="brand-lockup" aria-label="OHIN Studio home">
            <span className="brand-dot" />
            <span className="brand-name">OHIN Studio</span>
          </Link>
          <nav className="site-nav" aria-label="Primary">
            <Link href="/solutions">Solutions</Link>
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/community-guidelines">Guidelines</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <p>© {new Date().getFullYear()} OHIN Studio</p>
          <div className="footer-links">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/community-guidelines">Community Guidelines</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
