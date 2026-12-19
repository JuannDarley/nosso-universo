import test from "node:test";
import assert from "node:assert/strict";
import { day, countdown, elapsed } from "../src/time.ts";
const zone = "America/Sao_Paulo";
test("virada em Brasília", () => {
  const n = Date.parse("2026-11-20T03:00Z");
  assert.equal(day(zone, n) - day(zone, n - 1), 1);
  assert.deepEqual(elapsed("2025-11-20", zone, n), [1, 0, 0, 0, 0, 0]);
  assert.deepEqual(elapsed("2025-11-20", zone, n - 1), [0, 11, 30, 23, 59, 59]);
});
test("ano bissexto e meses", () =>
  assert.deepEqual(
    elapsed("2023-11-20", zone, Date.parse("2024-03-19T03:00Z")),
    [0, 3, 28, 0, 0, 0],
  ));
test("encontro opcional", () => {
  const c = { zone, meetingCountdownEnabled: true, meetingDate: "2027-01-01" };
  const n = Date.parse("2026-12-30T02:58:59Z");
  assert.deepEqual(countdown(c, n), [2, 0, 1, 1]);
  assert.equal(countdown({ ...c, meetingCountdownEnabled: false }, n), null);
  assert.equal(countdown({ ...c, meetingDate: null }, n), null);
  assert.equal(countdown(c, n + 3 * 86400000), null);
});
