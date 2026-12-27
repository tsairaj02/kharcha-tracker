const $ = (id) => document.getElementById(id);
let requestId = crypto.randomUUID();

async function loadExpenses() {
  const res = await fetch("/api/expenses");
  const expenses = await res.json();
  $("list").replaceChildren(
    ...expenses.map((e) => {
      const li = document.createElement("li");
      li.textContent = `${e.spentOn} | ₹${e.amountPaise / 100} | ${e.category} | ${e.note}`;
      return li;
    }),
  );
}

$("form").addEventListener("submit", async (event) => {
  event.preventDefault();
  $("save").disabled = true;
  try {
    const res = await fetch("/api/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: Number($("amount").value),
        category: $("category").value,
        note: $("note").value,
        requestId,
      }),
    });
    const result = await res.json();
    if (!res.ok && res.status !== 409) throw new Error(result.error);
    $("message").textContent = "Save ho gaya";
    $("form").reset();
    requestId = crypto.randomUUID();
    await loadExpenses();
  } catch (error) {
    $("message").textContent = `Error: ${error.message}`;
  } finally {
    $("save").disabled = false;
  }
});

loadExpenses();
