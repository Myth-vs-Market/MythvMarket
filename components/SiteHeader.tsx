import Link from "next/link";
import CtaLink from "./CtaLink.tsx";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/our-edge", label: "Our Edge" },
  { href: "/receipts", label: "The Receipts" },
  { href: "/faq", label: "FAQ" },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link href="/" className="brand">
          Myth <span>vs</span> Market
        </Link>
        <nav className="main-nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <CtaLink href="/join" cta="join" where="header">
          Join Free
        </CtaLink>
      </div>
      {/* On phones the menu sits in its own scrollable row under the logo. */}
      <nav className="mobile-nav" aria-label="Main (mobile)">
        <div className="wrap">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
