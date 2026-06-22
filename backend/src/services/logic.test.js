import test from "node:test";
import assert from "node:assert/strict";
import { normalizeToMonthly } from "./costEngine.js";
import { daysRemaining, isRenewingSoon } from "./dateCalculator.js";

test("monthly cost is unchanged", () => {
  assert.equal(normalizeToMonthly(10, "monthly"), 10);
});

test("yearly cost is divided by 12", () => {
  assert.equal(normalizeToMonthly(120, "yearly"), 10);
});

test("days remaining ignores time of day", () => {
  const now = new Date("2026-06-22T15:00:00");
  const renewal = new Date("2026-06-25T09:00:00");
  assert.equal(daysRemaining(renewal, now), 3);
});

test("renewal today is 0 days and flagged soon", () => {
  const now = new Date("2026-06-22T23:00:00");
  const renewal = new Date("2026-06-22T01:00:00");
  assert.equal(daysRemaining(renewal, now), 0);
  assert.equal(isRenewingSoon(renewal, now), true);
});

test("renewal 10 days out is not flagged soon", () => {
  assert.equal(
    isRenewingSoon(new Date("2026-07-02"), new Date("2026-06-22")),
    false,
  );
});
