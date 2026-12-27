import express from "express";
import { expenseRouter } from "./routes/expenses.js";

export const app = express();

app.use(express.json());
app.use(express.static("public"));

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/expenses", expenseRouter);
