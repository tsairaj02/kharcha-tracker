import { Expense } from "../models/Expense.js";

export function buildSummary(spentOn, rows, budget) {
  const paise = rows.reduce((sum, r) => sum + r.paise, 0);
  const total = paise / 100;
  const limit = Number(budget) > 0 ? Number(budget) : null;
  return {
    date: spentOn,
    total,
    categories: Object.fromEntries(rows.map((r) => [r._id, r.paise / 100])),
    budget: limit,
    overBudget: limit !== null && total > limit,
  };
}

export async function getSummary(spentOn) {
  const rows = await Expense.aggregate([
    { $match: { spentOn } },
    { $group: { _id: "$category", paise: { $sum: "$amountPaise" } } },
  ]);
  return buildSummary(spentOn, rows, process.env.DAILY_BUDGET);
}
