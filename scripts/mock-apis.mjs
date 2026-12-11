// Local stand-in for Airtable and Resend, for testing the signup flow without real keys.
import http from "node:http";
const records = new Map(); // id -> fields
const sent = []; const keys = new Set();
let n = 0;
const json = (res, code, obj) => { res.writeHead(code, { "content-type": "application/json" }); res.end(JSON.stringify(obj)); };
http.createServer(async (req, res) => {
  let body = ""; for await (const c of req) body += c;
  const url = new URL(req.url, "http://x");
  if (url.pathname === "/_state") return json(res, 200, { records: [...records].map(([id, f]) => ({ id, ...f })), sent });
  if (url.pathname.startsWith("/airtable/")) {
    const parts = url.pathname.split("/").filter(Boolean); // airtable, base, table, [id]
    if (req.method === "GET") {
      if (!url.searchParams.get("filterByFormula")) return json(res, 200, { records: [...records].map(([id, f]) => ({ id, fields: f })) });
      const m = /\{normalized_email\}='(.*)'/.exec(url.searchParams.get("filterByFormula") || "");
      const hit = [...records].find(([, f]) => f.normalized_email === m?.[1]);
      return json(res, 200, { records: hit ? [{ id: hit[0], fields: hit[1] }] : [] });
    }
    const b = JSON.parse(body);
    if (parts[3]) { Object.assign(records.get(parts[3]), b.fields); return json(res, 200, { id: parts[3], fields: records.get(parts[3]) }); }
    const f = b.records[0].fields;
    const hit = [...records].find(([, r]) => r.normalized_email === f.normalized_email);
    if (hit) { Object.assign(hit[1], f); return json(res, 200, { records: [{ id: hit[0], fields: hit[1] }], createdRecords: [], updatedRecords: [hit[0]] }); }
    const id = `rec${++n}`; records.set(id, { ...f });
    return json(res, 200, { records: [{ id, fields: f }], createdRecords: [id], updatedRecords: [] });
  }
  if (url.pathname === "/resend/emails") {
    const k = req.headers["idempotency-key"];
    if (!k || !keys.has(k)) { if (k) keys.add(k); const b = JSON.parse(body); sent.push({ to: b.to, key: k, subject: b.subject, text: b.text }); }
    return json(res, 200, { id: `em_${sent.length}` });
  }
  json(res, 404, {});
}).listen(4555, () => console.log("mock on 4555"));
