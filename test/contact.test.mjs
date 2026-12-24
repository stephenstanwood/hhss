import test from "node:test";
import assert from "node:assert/strict";
import { POST } from "../src/app/api/contact/route.ts";

const site = "https://helpsouthsudan.org";
const example = { name: "Sample", email: "form@qa.stoa.works", message: "Our school <group> & friends" };
const submit = (body, ip, origin = site) => POST(new Request(site + "/api/contact", {
  method: "POST", headers: { origin, "content-type": "application/json", "x-vercel-forwarded-for": ip },
  body: JSON.stringify(body),
}));

test("contact rejects foreign requests, malformed fields and missing credentials without delivery", async t => {
  delete process.env.RESEND_API_KEY;
  const mock = t.mock.method(globalThis, "fetch", async () => { throw Error("unexpected send"); });
  assert.equal((await submit(example, "1", site + ".invalid")).status, 403);
  assert.equal((await submit(null, "1")).status, 400);
  assert.equal((await submit({ ...example, name: [] }, "1")).status, 400);
  assert.equal((await submit({ ...example, subject: "First\r\nSecond" }, "1")).status, 400);
  assert.equal((await submit({ ...example, website: "bot" }, "1")).status, 200);
  assert.equal((await submit(example, "1")).status, 503);
  assert.equal((await submit(example, "1")).status, 429);
  assert.equal(mock.mock.callCount(), 0);
});

test("contact confirms only accepted delivery and keeps plain text plus safe HTML", async t => {
  process.env.RESEND_API_KEY = "test-only";
  const mock = t.mock.method(globalThis, "fetch", async () => new Response(null, { status: 500 }));
  assert.equal((await submit(example, "2")).status, 502);
  mock.mock.mockImplementation(async () => Response.json({ id: "sample" }));
  assert.equal((await submit(example, "2")).status, 200);
  const sent = JSON.parse(mock.mock.calls.at(-1).arguments[1].body);
  assert.ok(sent.text.includes(example.message));
  assert.match(sent.html, /&lt;group&gt; &amp; friends/);
  assert.equal(sent.html.match(/<a /g).length, 1);
  assert.equal(sent.reply_to, example.email);
  delete process.env.RESEND_API_KEY;
});
