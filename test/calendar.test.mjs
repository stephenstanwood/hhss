import test from "node:test";
import assert from "node:assert/strict";
import { getJubaState, matchIsOpen } from "../src/lib/calendar.ts";

test("match closes exactly at Pacific midnight", () => {
  assert.equal(matchIsOpen(Date.parse("2026-12-31T23:59:59.999-08:00")), true);
  assert.equal(matchIsOpen(Date.parse("2027-01-01T00:00:00-08:00")), false);
});
test("Juba local time, weekday boundaries and weekends", () => {
  for (const [utc, phase] of [
    ["24T04:20","dawn"], ["24T05:59","day"], ["24T06:00","school"],
    ["24T13:29","school"], ["24T13:30","day"], ["24T16:30","dusk"],
    ["24T18:00","night"], ["26T09:00","day"], ["27T09:00","day"],
  ]) assert.equal(getJubaState(new Date("2026-12-" + utc + ":00Z")).phase, phase);
  assert.equal(getJubaState(new Date("2026-12-24T15:07:00Z")).time, "5:07pm");
});
