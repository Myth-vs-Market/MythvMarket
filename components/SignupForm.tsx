"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { track } from "@vercel/analytics";
import { MARKETING_CONSENT_TEXT } from "@/lib/config.ts";

type Attribution = {
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  landingPage: string;
  referrer: string;
};

const EMPTY: Attribution = { utmSource: "", utmMedium: "", utmCampaign: "", utmContent: "", landingPage: "", referrer: "" };
const STORE_KEY = "mvm_attribution";

function readAttribution(): Attribution {
  const p = new URLSearchParams(window.location.search);
  const fromUrl: Attribution = {
    utmSource: p.get("utm_source") || "",
    utmMedium: p.get("utm_medium") || "",
    utmCampaign: p.get("utm_campaign") || "",
    utmContent: p.get("utm_content") || "",
    landingPage: window.location.pathname + window.location.search,
    referrer: document.referrer || "",
  };
  // Keep the first touch for this browser session, so moving between pages
  // doesn't lose where the visitor came from.
  try {
    const saved = sessionStorage.getItem(STORE_KEY);
    if (saved && !fromUrl.utmSource) return { ...EMPTY, ...(JSON.parse(saved) as Attribution) };
    sessionStorage.setItem(STORE_KEY, JSON.stringify(fromUrl));
  } catch {
    /* storage blocked: fall back to this page's values */
  }
  return fromUrl;
}

export default function SignupForm() {
  const router = useRouter();
  // Unique ids: the page shows this form twice, so labels must point at their own inputs.
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const startedAt = useRef<number>(0);
  const [attr, setAttr] = useState<Attribution>(EMPTY);
  const [busy, setBusy] = useState(false);
  const [fieldError, setFieldError] = useState<{ field: string; message: string } | null>(null);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    startedAt.current = Date.now();
    setAttr(readAttribution());
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setFieldError(null);
    setFormError("");
    const fd = new FormData(e.currentTarget);
    const payload = {
      firstName: String(fd.get("firstName") || ""),
      email: String(fd.get("email") || ""),
      marketingConsent: fd.get("marketingConsent") === "on",
      termsAccepted: fd.get("termsAccepted") === "on",
      company: String(fd.get("company") || ""),
      startedAt: startedAt.current,
      ...attr,
    };
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; field?: string; message?: string };
      if (res.ok && data.ok) {
        track("signup", { source: attr.utmSource || "direct" });
        router.push("/welcome");
        return;
      }
      if (data.field && data.message) setFieldError({ field: data.field, message: data.message });
      else setFormError(data.message || "Something went wrong. Please try again.");
    } catch {
      setFormError("We couldn't reach the server. Check your connection and try again.");
    }
    setBusy(false);
  }

  const err = (f: string) => (fieldError?.field === f ? <p className="error" role="alert">{fieldError.message}</p> : null);

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <h3>Get the free feed</h3>
      {formError && <div className="form-error" role="alert">{formError}</div>}

      <div className="field">
        <label htmlFor={id("firstName")}>First name</label>
        <input id={id("firstName")} name="firstName" type="text" autoComplete="given-name" maxLength={60} required />
        {err("firstName")}
      </div>

      <div className="field">
        <label htmlFor={id("email")}>Email</label>
        <input id={id("email")} name="email" type="email" autoComplete="email" inputMode="email" maxLength={254} required />
        {err("email")}
      </div>

      {/* Honeypot: hidden from people, bots fill it in. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor={id("company")}>Company</label>
        <input id={id("company")} name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="check">
        <input type="checkbox" name="marketingConsent" />
        <span>{MARKETING_CONSENT_TEXT}</span>
      </label>

      <label className="check">
        <input type="checkbox" name="termsAccepted" required />
        <span>
          I agree to the <Link href="/terms" target="_blank">Terms and Risk Disclosure</Link> and have read the{" "}
          <Link href="/privacy" target="_blank">Privacy Policy</Link>.
        </span>
      </label>
      {err("termsAccepted")}

      <button className="btn" type="submit" disabled={busy} style={{ width: "100%" }}>
        {busy ? "Saving…" : "Join free"}
      </button>
      <p className="fine">Free. No card. You'll get one welcome email with the WhatsApp link.</p>
    </form>
  );
}
