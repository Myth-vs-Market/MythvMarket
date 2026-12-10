import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Myth vs Market",
  description: "Free trading research feed on WhatsApp. Research plus human judgment, with every result labeled.",
  metadataBase: new URL("https://mythvsmarket.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="wrap header-row">
            <Link href="/" className="brand">
              Myth <span>vs</span> Market
            </Link>
            <Link href="/#signup" className="header-cta">
              Join free
            </Link>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-row">
            <p>© {new Date().getFullYear()} Myth vs Market. Educational content, not financial advice.</p>
            <nav>
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms &amp; Risk Disclosure</Link>
              <Link href="/unsubscribe">Unsubscribe</Link>
              <a href="mailto:support@mythvsmarket.com">support@mythvsmarket.com</a>
            </nav>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
