"use client";

import type React from "react";
import { useEffect, useRef, useState } from "react";

// Plays a short "reveal" of the original close chart once, when it scrolls into view.
// The poster is the full final chart, so anyone who can't or won't play it still sees the result.
export default function RevealVideo({
  src,
  poster,
  label,
  caption,
  className = "",
}: {
  src: string;
  poster: string;
  label: string;
  caption?: React.ReactNode | null; // null hides the caption (the page shows its own)
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ended, setEnded] = useState(false);
  const [canAutoplay, setCanAutoplay] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;
    setCanAutoplay(true);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting && e.intersectionRatio >= 0.6)) {
          v.play().catch(() => setCanAutoplay(false));
          io.disconnect();
        }
      },
      { threshold: [0.6] },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const replay = () => {
    const v = ref.current;
    if (!v) return;
    v.currentTime = 0;
    setEnded(false);
    v.play().catch(() => {});
  };

  return (
    <figure className={`receipt-shot reveal ${className}`}>
      <div className="reveal-frame">
        <video
          ref={ref}
          src={src}
          poster={poster}
          muted
          playsInline
          preload={canAutoplay ? "metadata" : "none"}
          onEnded={() => setEnded(true)}
          aria-label={label}
        />
        {(ended || !canAutoplay) && (
          <button type="button" className="reveal-replay" onClick={replay}>
            {ended ? "↻ Replay" : "▶ Play"}
          </button>
        )}
      </div>
      {caption !== null && <figcaption>
        {caption ?? <>{label}. The original close chart, revealed step by step from the entry. Not live price data.</>}
      </figcaption>}
    </figure>
  );
}
