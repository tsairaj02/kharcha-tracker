import { test } from "node:test";
import assert from "node:assert/strict";
import { app } from "../src/app.js";
import { buildSummary } from "../src/services/summary.js";
import { todayIST } from "../src/services/date.js";

test("summary total aur budget sahi", () => {
  const s = buildSummary(
    "2026-01-01",
    [
      { _id: "Food", paise: 3050 },
      { _id: "Travel", paise: 2000 },
    ],
    "50",
  );
  assert.equal(s.total, 50.5);
  assert.equal(s.overBudget, true);
});

test("date India ke hisaab se", () => {
  assert.equal(todayIST(new Date("2026-01-01T20:00:00Z")), "2026-01-02");
});

test("bina sahi key ke API band", async (t) => {
  process.env.API_KEY = "test-key";
  const server = app.listen(0, "127.0.0.1");
  t.after(() => server.close());
  await new Promise((resolve) => server.once("listening", resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  assert.equal((await fetch(`${base}/health`)).status, 200);
  assert.equal((await fetch(`${base}/api/expenses`)).status, 401);
  const res = await fetch(`${base}/api/expenses`, {
    headers: { "x-api-key": "test-key" },
  });
  assert.equal(res.status, 503);
});
