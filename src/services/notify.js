import nodemailer from "nodemailer";
import { Expense } from "../models/Expense.js";

export async function sendTodayTotal(spentOn) {
  const { GMAIL_USER, GMAIL_APP_PASSWORD } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    throw new Error("Gmail settings .env mein nahi hain");
  }

  const [result] = await Expense.aggregate([
    { $match: { spentOn } },
    { $group: { _id: null, paise: { $sum: "$amountPaise" } } },
  ]);
  const total = (result?.paise ?? 0) / 100;

  const mailer = nodemailer.createTransport({
    service: "gmail",
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
  });

  await mailer.sendMail({
    from: GMAIL_USER,
    to: GMAIL_USER,
    subject: `Aaj ka kharcha: ₹${total}`,
    text: `${spentOn} ko ab tak ₹${total} kharch hue hain.`,
  });
}
