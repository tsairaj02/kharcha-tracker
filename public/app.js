const $ = (id) => document.getElementById(id);
let requestId = crypto.randomUUID();
let editId = null;

async function api(path, method = "GET", body) {
  const res = await fetch(path, {
    method,
    headers: {
      "Content-Type": "application/json",
      "x-api-key": localStorage.getItem("apiKey") ?? "",
    },
    body: body && JSON.stringify(body),
  });
  if (res.status === 204 || res.status === 409) return null;
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.error ?? `Request fail (${res.status})`);
  return result;
}

const showError = (error) => {
  $("message").textContent = `Error: ${error.message}`;
};

function button(label, onClick) {
  const el = document.createElement("button");
  el.textContent = label;
  el.addEventListener("click", onClick);
  return el;
}

function resetForm() {
  editId = null;
  requestId = crypto.randomUUID();
  $("form").reset();
  $("save").textContent = "Save";
}

async function load() {
  const [expenses, summary] = await Promise.all([
    api("/api/expenses"),
    api("/api/summary/today"),
  ]);
  const split = Object.entries(summary.categories).map(
    ([name, amount]) => `${name}: ₹${amount}`,
  );
  const warning = summary.overBudget
    ? `\n⚠️ Budget ₹${summary.budget} paar!`
    : "";
  $("summary").textContent =
    [`Aaj: ₹${summary.total}`, ...split].join("\n") + warning;
  $("list").replaceChildren(
    ...expenses.map((e) => {
      const li = document.createElement("li");
      li.textContent = `${e.spentOn} | ₹${e.amountPaise / 100} | ${e.category} | ${e.note}`;
      li.append(
        button("Edit", () => {
          editId = e._id;
          $("amount").value = e.amountPaise / 100;
          $("category").value = e.category;
          $("note").value = e.note;
          $("save").textContent = "Update";
        }),
        button("Delete", async () => {
          if (!confirm("Delete karein?")) return;
          try {
            await api(`/api/expenses/${e._id}`, "DELETE");
            resetForm();
            await load();
          } catch (error) {
            showError(error);
          }
        }),
      );
      return li;
    }),
  );
}

$("form").addEventListener("submit", async (event) => {
  event.preventDefault();
  $("save").disabled = true;
  const data = {
    amount: Number($("amount").value),
    category: $("category").value,
    note: $("note").value,
  };
  try {
    if (editId) await api(`/api/expenses/${editId}`, "PATCH", data);
    else await api("/api/expenses", "POST", { ...data, requestId });
    resetForm();
    $("message").textContent = "Save ho gaya ✅";
    await load();
  } catch (error) {
    showError(error);
  } finally {
    $("save").disabled = false;
  }
});

$("key").addEventListener("change", () => {
  localStorage.setItem("apiKey", $("key").value.trim());
  $("key").value = "";
  $("message").textContent = "";
  load().catch(showError);
});

load().catch(showError);
