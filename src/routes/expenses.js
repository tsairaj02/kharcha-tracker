import { Router } from "express";
import mongoose from "mongoose";
import { Expense } from "../models/Expense.js";
import { validateExpense } from "../services/validateExpense.js";
import { alertAfterSave } from "../services/notify.js";

export const expenseRouter = Router();

expenseRouter.param("id", (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id))
    return res.status(400).json({ error: "id galat hai" });
  next();
});

expenseRouter.post("/", async (req, res) => {
  const { data, error: message } = validateExpense(req.body);
  if (message) return res.status(400).json({ error: message });
  try {
    const expense = await Expense.create(data);
    res.status(201).json(expense);
    alertAfterSave(expense.spentOn).catch((error) => {
      console.error("Email nahi gaya:", error.message);
    });
  } catch (error) {
    if (error.code === 11000)
      return res.status(409).json({ error: "Ye entry pehle se hai" });
    throw error;
  }
});

expenseRouter.get("/", async (req, res) => {
  res.json(await Expense.find().sort({ createdAt: -1 }).limit(50));
});

expenseRouter.patch("/:id", async (req, res) => {
  const expense = await Expense.findById(req.params.id);
  if (!expense) return res.status(404).json({ error: "Entry nahi mili" });
  const body = req.body ?? {};
  const { data, error: message } = validateExpense({
    amount: body.amount ?? expense.amountPaise / 100,
    category: body.category ?? expense.category,
    note: body.note ?? expense.note,
  });
  if (message) return res.status(400).json({ error: message });
  expense.set({
    amountPaise: data.amountPaise,
    category: data.category,
    note: data.note,
  });
  res.json(await expense.save());
});

expenseRouter.delete("/:id", async (req, res) => {
  const deleted = await Expense.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ error: "Entry nahi mili" });
  res.status(204).end();
});
