import { Router } from "express";
import { Expense } from "../models/Expense.js";
import { validateExpense } from "../services/validateExpense.js";
import { sendTodayTotal } from "../services/notify.js";

export const expenseRouter = Router();

expenseRouter.post("/", async (req, res) => {
  const { data, error: message } = validateExpense(req.body);
  if (message) return res.status(400).json({ error: message });

  try {
    const expense = await Expense.create(data);
    res.status(201).json(expense);
    sendTodayTotal(expense.spentOn).catch((error) => {
      console.error("Email nahi gaya:", error.message);
    });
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
