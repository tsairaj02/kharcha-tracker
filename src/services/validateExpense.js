const CATEGORIES = ["Food", "Travel", "Shopping", "Bills", "Other"];
const MAX_AMOUNT = 1000000;

export function validateExpense(body = {}) {
  const { amount, category, note, requestId } = body;

  if (typeof amount !== "number" || !Number.isFinite(amount)) {
    return { error: "Amount number hona chahiye" };
  }
  const paise = Math.round(amount * 100);
  if (paise < 1 || amount > MAX_AMOUNT) {
    return { error: "Amount 0.01 se 1000000 ke beech ho" };
  }
  if (Math.abs(amount * 100 - paise) > 0.000001) {
    return { error: "Sirf 2 decimal tak" };
  }
  if (!CATEGORIES.includes(category)) {
    return { error: "Category galat hai" };
  }
  if (note !== undefined && (typeof note !== "string" || note.length > 200)) {
    return { error: "Note 200 characters tak ka text ho" };
  }
  if (
    requestId !== undefined &&
    (typeof requestId !== "string" || !requestId || requestId.length > 100)
  ) {
    return { error: "requestId galat hai" };
  }
  return { data: { amountPaise: paise, category, note, requestId } };
}
