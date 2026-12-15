"use client";

import Link from "next/link";
import { track } from "@vercel/analytics";

// A button-style link that also records a click event (once analytics is switched on).
// `cta` names the button, `where` names the spot on the page, so clicks can be compared.
export default function CtaLink({
  href,
  cta,
  where,
  variant = "primary",
  children,
}: {
  href: string;
  cta: string;
  where: string;
  variant?: "primary" | "secondary" | "link";
  children: React.ReactNode;
}) {
  const external = href.startsWith("http");
  const className = variant === "primary" ? "btn" : variant === "link" ? "text-cta" : "btn btn-secondary";
  const onClick = () => track("cta_click", { cta, where });
  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
