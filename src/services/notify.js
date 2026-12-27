import nodemailer from "nodemailer";
import { getSummary } from "./summary.js";
import { todayIST, timeIST } from "./date.js";

export async function sendSummaryEmail(summary) {
  const { GMAIL_USER, GMAIL_APP_PASSWORD } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    throw new Error("Gmail settings .env mein nahi hain");
  }
  const mailer = nodemailer.createTransport({
    service: "gmail",
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
  });
  const lines = Object.entries(summary.categories).map(
    ([name, amount]) => `${name}: ₹${amount}`,
  );
  const warning = summary.overBudget
    ? `\n\nBudget ₹${summary.budget} paar ho gaya!`
    : "";
  await mailer.sendMail({
    from: GMAIL_USER,
    to: GMAIL_USER,
    subject: `${summary.overBudget ? "⚠️ " : ""}Kharcha ${summary.date}: ₹${summary.total}`,
    text: `Total: ₹${summary.total}\n${lines.join("\n")}${warning}`,
  });
}

// ALERT_MODE=instant: har entry par mail. ALERT_MODE=daily: sirf budget paar hone par.
export async function alertAfterSave(spentOn) {
  const summary = await getSummary(spentOn);
  if (process.env.ALERT_MODE === "daily" && !summary.overBudget) return;
  await sendSummaryEmail(summary);
}

export function startDailySummary() {
  const at = process.env.SUMMARY_TIME;
  if (!at) return;
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(at)) {
    console.error("SUMMARY_TIME HH:MM format mein ho, jaise 21:00");
    return;
  }
  let lastSent = "";
  let busy = false;
  setInterval(async () => {
    const today = todayIST();
    if (busy || lastSent === today || timeIST() < at) return;
    busy = true;
    try {
      const summary = await getSummary(today);
      if (summary.total > 0) await sendSummaryEmail(summary);
      lastSent = today;
    } catch (error) {
      console.error("Daily summary nahi gayi:", error.message);
    } finally {
      busy = false;
    }
  }, 60_000);
}
