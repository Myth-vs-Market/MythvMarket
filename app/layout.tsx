import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader.tsx";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Myth vs Market | Market Behavior. Not Market Mythology.",
  description:
    "Research-informed four-hour forex and gold swing trading ideas, powered by our proprietary Market Behavior Engine. Free WhatsApp channel.",
  metadataBase: new URL("https://mythvsmarket.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-row">
            <p>© {new Date().getFullYear()} Myth vs Market. Educational content, not financial advice.</p>
            <nav>
              <Link href="/our-edge">Our Edge</Link>
              <Link href="/receipts">The Receipts</Link>
              <Link href="/faq">FAQ</Link>
              <Link href="/join">Join Free</Link>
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
