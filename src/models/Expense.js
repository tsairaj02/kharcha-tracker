import mongoose from "mongoose";
import { randomUUID } from "node:crypto";

const todayIST = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(
    new Date(),
  );

const expenseSchema = new mongoose.Schema(
  {
    amountPaise: { type: Number, required: true, min: 1 },
    category: {
      type: String,
      required: true,
      enum: ["Food", "Travel", "Shopping", "Bills", "Other"],
    },
    note: { type: String, maxlength: 200, default: "" },
    spentOn: { type: String, default: todayIST },
    requestId: { type: String, unique: true, default: () => randomUUID() },
  },
  { timestamps: true },
);

export const Expense = mongoose.model("Expense", expenseSchema);
