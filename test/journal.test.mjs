import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";

test("assembly uses the short June recording, with timed captions and no autoplay", () => {
  const video = "public/videos/juba-assembly-june2026";
  const page = readFileSync("src/components/field-dispatch.tsx", "utf8");
  assert.match(page, /controls playsInline preload="none"/);
  assert.doesNotMatch(page, /autoPlay|00000065/);
  assert.ok(statSync(video + ".mp4").size <= 3_000_000);
  const track = readFileSync(video + ".vtt", "utf8");
  assert.match(track, /^WEBVTT/);
  let previous = 0;
  for (const [, start, end] of track.matchAll(/00:00:([\d.]+) --> 00:00:([\d.]+)/g)) {
    assert.ok(+start >= previous && +end > +start && +end <= 35.07);
    previous = +end;
  }
  assert.ok(previous >= 35);
});

test("the six school profiles each have a distinct published image", () => {
  const page = readFileSync("src/components/schools-map.tsx", "utf8");
  const paths = [...page.matchAll(/img: "([^"]+)"/g)].map(([,slug]) => "public/photos/" + slug + ".jpg");
  assert.equal(paths.length, 6);
  const bytes = paths.map(path => readFileSync(path));
  assert.ok(bytes.every((data, i) => bytes.slice(0, i).every(other => !data.equals(other))));
});

