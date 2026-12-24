const TO = "helpinghandsforsouthsudan@gmail.com";
const origins = new Set(["https://helpsouthsudan.org", "https://www.helpsouthsudan.org"]);
const recent = new Map<string, { count: number; expires: number }>();

function accepts(req: Request) {
  try {
    const origin = req.headers.get("origin") || new URL(req.headers.get("referer") || "").origin;
    return origins.has(origin) || (process.env.NODE_ENV === "development"
      && origin === new URL(req.url).origin && ["127.0.0.1", "localhost"].includes(new URL(origin).hostname));
  } catch { return false; }
}

// Per warm instance. Only trust the address set by Vercel at the edge.
function limited(req: Request) {
  const address = req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  for (const [ip, bucket] of recent) if (bucket.expires <= now) recent.delete(ip);
  const existing = recent.get(address);
  if (existing) return ++existing.count > 5;
  if (recent.size >= 4096) return true;
  recent.set(address, { count: 1, expires: now + 60_000 });
  return false;
}

function fail(status: number, error: string) {
  return Response.json({ error }, { status });
}

export async function POST(req: Request) {
  if (!accepts(req)) return fail(403, "Please send your note from our contact page.");
  if (req.headers.get("content-type")?.split(";")[0].trim() !== "application/json")
    return fail(415, "Please use the contact form.");
  if (Number(req.headers.get("content-length")) > 32768) return fail(413, "Message is too long.");
  if (limited(req)) return fail(429, "Please wait a minute before trying again.");
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail(400, "Invalid request.");
  if (body.website) return Response.json({ ok: true });

  const field = (key: string): string => typeof body[key] === "string" ? body[key].trim() : "";
  const name = field("name"), email = field("email"), message = field("message");
  const subject = field("subject") || "Message from website";
  if (!name || !email || !message) return fail(400, "Name, email and message are required.");
  if (/[\r\n]/.test(name + subject) || name.length > 150 || subject.length > 200)
    return fail(400, "Please check the name and subject.");
  if (!/^[^\s@<>,;:"\\]+@[^\s@<>,;:"\\]+\.[^\s@<>,;:"\\]+$/.test(email) || email.length > 254)
    return fail(400, "Please check your email address.");
  if (message.length > 5000) return fail(400, "Please keep your message under 5,000 characters.");

  const apiKey = process.env.RESEND_API_KEY;
  const unavailable = "We couldn’t send your note. Please email us directly or try again later.";
  if (!apiKey) return fail(503, unavailable);

  const text = `Helping Hands for South Sudan\n\n${subject}\nFrom ${name} <${email}>\n\n${message}\n\nReply to ${email}`;
  const html = `<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<style>@media(prefers-color-scheme:dark){body{background:#1d1720!important;color:#faf5ea!important}.paper{background:#332838!important}.tag{color:#efb3f5!important}}</style></head>
<body style="background:#ebe5d3;color:#231d21;margin:0;padding:20px 12px;font:16px/1.55 Arial,sans-serif">
<div class="paper" style="max-width:500px;margin:auto;background:#fffdf8;border-top:7px solid #67156e;padding:24px;overflow-wrap:anywhere">
<img style="background:#fffdf8;border-radius:3px;display:block;padding:4px" src="https://helpsouthsudan.org/logo/logo-color.png" alt="" width="134" height="75">
<div class="tag" style="margin:10px 0 24px;font:bold 13px/1.45 Arial,sans-serif;letter-spacing:1.2px;color:#67156e;text-transform:uppercase">Helping Hands for South Sudan</div>
<h1 style="font:700 28px/1.2 Georgia,serif;margin:0 0 12px">${escapeHtml(subject)}</h1>
<div style="font-size:15px;border-bottom:2px solid #d8ab3a;padding-bottom:18px">From <strong>${escapeHtml(name)}</strong><br>${escapeHtml(email)}</div>
<p style="white-space:pre-wrap;margin:22px 0 28px">${escapeHtml(message)}</p>
<a href="mailto:${encodeURIComponent(email).replace("%40","@")}" style="display:inline-block;padding:13px 24px;font-weight:bold;color:#fff;background:#67156e;border:2px solid #231d21;text-decoration:none">Reply by email</a>
</div></body></html>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST", signal: AbortSignal.timeout(10_000),
    headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Helping Hands website <noreply@helpsouthsudan.org>",
      to: [TO], reply_to: email, subject: "[Website] " + subject, text, html,
    }),
  }).catch(() => null);
  if (!res?.ok) return fail(502, unavailable);
  return Response.json({ ok: true });
}

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
