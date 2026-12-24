import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { setTimeout as pause } from "node:timers/promises";
import { matchIsOpen, matchEndsAt } from "../src/lib/calendar.ts";

const read = path => readFileSync(path, "utf8");
const hash = file => createHash("sha256").update(readFileSync(file)).digest("hex");
const banned = /ayúdanos|\bHH4SS\b|\blocal\s+staff\b|Summer 2026/i;
for (const file of readdirSync("src", { recursive: true }).filter(f => f.endsWith(".tsx"))) {
  assert.doesNotMatch(read("src/" + file), banned, file);
}
assert(matchIsOpen(matchEndsAt - 1) && !matchIsOpen(matchEndsAt));
assert(!matchIsOpen(Math.max(Date.now(), Date.parse("2027-01-01T08:00:00Z"))));

for (const page of ["index", "our-story", "about-south-sudan", "contact", "events", "donate", "thank-you"]) {
  const html = read(".next/server/app/" + page + ".html");
  assert.doesNotMatch(html, banned, page);
  // A cached static response must never contain a time-limited appeal.
  assert.doesNotMatch(html, /data-match=|year-end match|\$60,000/i, page);
  // The timeline has mutually exclusive sticky and inline layouts.
  const layouts = { desktop: new Map(), mobile: new Map() };
  for (const [tag, source] of html.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/gi)) {
    const url = new URL(source.replaceAll("&amp;", "&"), "https://helpsouthsudan.org");
    const photo = url.searchParams.get("url") ?? decodeURIComponent(url.pathname);
    if (!photo.startsWith("/") || photo.startsWith("/logo/")) continue;
    const key = hash("public" + photo);
    for (const [layout, photos] of Object.entries(layouts)) {
      if (tag.includes("data-timeline=") && !tag.includes('data-timeline="' + layout + '"')) continue;
      assert(!photos.has(key), page + " repeats " + photo + " and " + photos.get(key));
      photos.set(key, photo);
    }
  }
  console.log(page, layouts.desktop.size, layouts.mobile.size, "unique images on desktop and mobile");
}

const scheduled = read("scripts/scheduled-images.txt").trim().split(/\r?\n/);
if (Date.now() < Date.parse("2027-04-30T07:00:00Z")) {
  assert.equal(new Set(scheduled).size, 30);
  for (const file of scheduled) {
    assert.match(file, /^public\/(photos|social)\/[\w./-]+\.jpg$/i);
    assert.equal(readFileSync(file).readUInt16BE(0), 0xffd8, file);
    if (process.argv.includes("--live")) {
      await pause(1000);
      const url = "https://raw.githubusercontent.com/stephenstanwood/hhss/main/" + file;
      const response = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(20000) });
      assert(response.ok && response.headers.get("content-type")?.startsWith("image/"), file);
    }
  }
  console.log(scheduled.length, "scheduled images checked", process.argv.includes("--live") ? "including live URLs" : "in checkout");
}
