// Minimal Airtable REST client. Server-side only: the token never reaches the browser.
import "server-only";

// AIRTABLE_API_URL is only for local tests against a mock.
const API = process.env.AIRTABLE_API_URL || "https://api.airtable.com/v0";

export class AirtableError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

function env(name: string): string {
  const v = process.env[name];
  if (!v) throw new AirtableError(500, `Missing environment variable ${name}`);
  return v;
}

function tableUrl(): string {
  return `${API}/${env("AIRTABLE_BASE_ID")}/${env("AIRTABLE_TABLE_ID")}`;
}

async function call<T>(url: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${env("AIRTABLE_TOKEN")}`,
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new AirtableError(res.status, `Airtable ${res.status}: ${text.slice(0, 300)}`);
  }
  return (await res.json()) as T;
}

export type Fields = Record<string, string | number | boolean | null>;
type AirtableRecord = { id: string; fields: Record<string, unknown> };

/** Escape a value for use inside a single-quoted Airtable formula string. */
export function formulaString(v: string): string {
  return `'${v.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}

export async function findByNormalizedEmail(normalizedEmail: string, fields: string[] = []): Promise<AirtableRecord | null> {
  const params = new URLSearchParams();
  params.set("filterByFormula", `{normalized_email}=${formulaString(normalizedEmail)}`);
  params.set("maxRecords", "1");
  for (const f of fields) params.append("fields[]", f);
  const data = await call<{ records: AirtableRecord[] }>(`${tableUrl()}?${params.toString()}`);
  return data.records[0] ?? null;
}

/**
 * Create the record, merging on normalized_email so two simultaneous submits
 * end up as one record. Returns whether this call created it.
 */
export async function upsertByNormalizedEmail(fields: Fields): Promise<{ id: string; created: boolean }> {
  const data = await call<{ records: AirtableRecord[]; createdRecords?: string[] }>(tableUrl(), {
    method: "PATCH",
    body: JSON.stringify({
      performUpsert: { fieldsToMergeOn: ["normalized_email"] },
      records: [{ fields }],
    }),
  });
  const rec = data.records[0];
  return { id: rec.id, created: (data.createdRecords ?? []).includes(rec.id) };
}

export async function updateRecord(id: string, fields: Fields): Promise<void> {
  await call(`${tableUrl()}/${id}`, { method: "PATCH", body: JSON.stringify({ fields }) });
}

/** Read every record (only the named fields), 100 per call. Returns rows and how many calls it took. */
export async function listAll(fields: string[]): Promise<{ rows: Record<string, unknown>[]; calls: number }> {
  const rows: Record<string, unknown>[] = [];
  let offset: string | undefined;
  let calls = 0;
  do {
    const params = new URLSearchParams();
    params.set("pageSize", "100");
    for (const f of fields) params.append("fields[]", f);
    if (offset) params.set("offset", offset);
    const data = await call<{ records: AirtableRecord[]; offset?: string }>(`${tableUrl()}?${params.toString()}`);
    calls++;
    for (const r of data.records) rows.push(r.fields);
    offset = data.offset;
  } while (offset && calls < 50);
  return { rows, calls };
}
