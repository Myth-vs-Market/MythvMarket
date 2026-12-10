"use client";

import { track } from "@vercel/analytics";

// Counts clicks on the WhatsApp button. A click is not a confirmed follow.
export default function TrackedLink({
  href,
  event,
  className,
  children,
}: {
  href: string;
  event: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer" onClick={() => track(event)}>
      {children}
    </a>
  );
}
