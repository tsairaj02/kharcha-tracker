import { test } from "node:test";
import assert from "node:assert/strict";
import { validateExpense } from "../src/services/validateExpense.js";

test("sahi data paise mein badalta hai", () => {
  const { data } = validateExpense({ amount: 10.5, category: "Food" });
  assert.equal(data.amountPaise, 1050);
});

test("galat data reject hota hai", () => {
  const bad = [true, "50", -5, 0, 10.555, 2000000];
  for (const amount of bad) {
    assert.ok(validateExpense({ amount, category: "Food" }).error, `${amount}`);
  }
  assert.ok(validateExpense({ amount: 5, category: "Pizza" }).error);
  assert.ok(validateExpense().error);
});
