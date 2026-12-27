import express from "express";
import mongoose from "mongoose";
import { rateLimit } from "express-rate-limit";
import { expenseRouter } from "./routes/expenses.js";
import { requireApiKey } from "./middleware/apiKey.js";
import { getSummary } from "./services/summary.js";
import { todayIST } from "./services/date.js";

export const app = express();

app.use(express.json({ limit: "10kb" }));
app.use(express.static("public"));

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", rateLimit({ windowMs: 60_000, limit: 60 }), requireApiKey);
app.use("/api", (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ error: "Database se connection nahi hai" });
  }
  next();
});
app.use("/api/expenses", expenseRouter);
app.get("/api/summary/today", async (req, res) => {
  res.json(await getSummary(todayIST()));
});

app.use((error, req, res, next) => {
  const status = error.status ?? 500;
  if (status >= 500) console.error(error);
  res
    .status(status)
    .json({ error: status >= 500 ? "Server error" : "Request galat hai" });
});
