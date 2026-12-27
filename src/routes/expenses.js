import { Router } from "express";
import { Expense } from "../models/Expense.js";

export const expenseRouter = Router();

expenseRouter.post("/", async (req, res) => {
  const { amount, category, note, requestId } = req.body ?? {};
  try {
    const expense = await Expense.create({
      amountPaise: Math.round(Number(amount) * 100),
      category,
      note,
      requestId,
    });
    res.status(201).json(expense);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }
    if (error.code === 11000) {
      return res.status(409).json({ error: "Ye entry pehle se hai" });
    }
    throw error;
  }
});

expenseRouter.get("/", async (req, res) => {
  res.json(await Expense.find().sort({ createdAt: -1 }).limit(50));
});
