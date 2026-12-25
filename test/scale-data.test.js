import test from "node:test";
import assert from "node:assert/strict";
import { calculateScores } from "../scale-data.js";

test("returns zeroes for an empty assessment", () => {
  assert.deepEqual(calculateScores({}), {
    severity: 0,
    screening: 0,
    answered: 0
  });
});

test("sums all severity points and counts only positive screening items", () => {
  const result = calculateScores({
    1: 2,
    2: 0,
    12: 3,
    14: 1,
    15: 3,
    23: 2
  });

  assert.deepEqual(result, {
    severity: 11,
    screening: 3,
    answered: 6
  });
});

test("does not count additional severity items in the screening score", () => {
  const result = calculateScores({ 15: 3, 22: 2 });
  assert.equal(result.screening, 0);
  assert.equal(result.severity, 5);
});
