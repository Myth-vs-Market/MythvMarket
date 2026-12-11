import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { validateSignup, deriveFirstSource, MIN_FILL_MS } from "../lib/validate.ts";
import { verifySvixSignature, statusForEvent } from "../lib/webhook.ts";
import { welcomeHtml, welcomeText } from "../lib/email.ts";

const now = 1_800_000_000_000;
const good = { firstName: " Ana ", email: " Ana@Example.COM ", termsAccepted: true, startedAt: now - 10_000 };

test("valid signup is normalized", () => {
  const r = validateSignup(good, now);
  assert.equal(r.ok, true);
  if (r.ok) {
    assert.equal(r.value.firstName, "Ana");
    assert.equal(r.value.normalizedEmail, "ana@example.com");
    assert.equal(r.value.marketingConsent, false);
    assert.equal(r.value.firstSource, "direct");
  }
});

test("terms are required", () => {
  const r = validateSignup({ ...good, termsAccepted: false }, now);
  assert.equal(r.ok, false);
  assert.ok(!r.ok && "field" in r && r.field === "termsAccepted");
});

test("bad email and missing name rejected", () => {
  assert.equal(validateSignup({ ...good, email: "nope" }, now).ok, false);
  assert.equal(validateSignup({ ...good, firstName: "  " }, now).ok, false);
});

test("honeypot and too-fast submits are bots", () => {
  const a = validateSignup({ ...good, company: "Acme" }, now);
  const b = validateSignup({ ...good, startedAt: now - (MIN_FILL_MS - 1) }, now);
  assert.ok(!a.ok && "bot" in a);
  assert.ok(!b.ok && "bot" in b);
});

test("marketing consent only when explicitly true", () => {
  const r = validateSignup({ ...good, marketingConsent: "true" }, now);
  assert.ok(r.ok && r.value.marketingConsent === false);
  const r2 = validateSignup({ ...good, marketingConsent: true }, now);
  assert.ok(r2.ok && r2.value.marketingConsent === true);
});

test("first source", () => {
  assert.equal(deriveFirstSource("TikTok", ""), "tiktok");
  assert.equal(deriveFirstSource("", "https://www.instagram.com/x"), "instagram.com");
  assert.equal(deriveFirstSource("", "https://mythvsmarket.com/"), "direct");
});

test("svix signature verify", () => {
  const secretBytes = Buffer.from("supersecretkey-supersecretkey-12");
  const secret = "whsec_" + secretBytes.toString("base64");
  const ts = 1_800_000_000;
  const body = '{"type":"email.bounced"}';
  const sig = createHmac("sha256", secretBytes).update(`msg_1.${ts}.${body}`).digest("base64");
  const base = { secret, id: "msg_1", timestamp: String(ts), body, nowSeconds: ts + 10 };
  assert.equal(verifySvixSignature({ ...base, signature: `v1,${sig}` }), true);
  assert.equal(verifySvixSignature({ ...base, signature: `v1,bad v1,${sig}` }), true);
  assert.equal(verifySvixSignature({ ...base, signature: `v1,${sig}`, body: body + " " }), false);
  assert.equal(verifySvixSignature({ ...base, signature: `v1,${sig}`, nowSeconds: ts + 3600 }), false);
  assert.equal(verifySvixSignature({ ...base, signature: null }), false);
});

test("event mapping", () => {
  assert.equal(statusForEvent({ type: "email.complained" }), "COMPLAINT");
  assert.equal(statusForEvent({ type: "email.bounced", data: { bounce: { type: "Permanent" } } }), "BOUNCED");
  assert.equal(statusForEvent({ type: "email.bounced", data: { bounce: { type: "Transient" } } }), null);
  assert.equal(statusForEvent({ type: "email.delivered" }), null);
});

test("welcome email escapes name and falls back to 'there'", () => {
  assert.ok(welcomeHtml("<b>x</b>").includes("Hi &lt;b&gt;x&lt;/b&gt;,"));
  assert.ok(welcomeText("").startsWith("Hi there,"));
  assert.ok(welcomeHtml("Ana").includes("whatsapp.com/channel/0029VbEVyVnDzgT7SS2bvb3x") && welcomeText("Ana").includes("Market Behavior Engine") && welcomeText("Ana").includes("mythvsmarket.com/receipts"));
});
