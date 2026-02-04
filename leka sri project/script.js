let expenses = [];
const limit = 1000;

const expenseForm = document.getElementById("expenseForm");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const notesInput = document.getElementById("notes");

const list = document.getElementById("list");
const total = document.getElementById("total");
const food = document.getElementById("food");
const travel = document.getElementById("travel");
const bills = document.getElementById("bills");
const others = document.getElementById("others");

expenseForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const amount = Number(amountInput.value);
  const category = categoryInput.value;
  const date = dateInput.value;
  const notes = notesInput.value;

  if (amount <= 0 || isNaN(amount)) {
    alert("Enter valid amount");
    return;
  }

  if (!date) {
    alert("Select date");
    return;
  }

  expenses.push({ amount, category, date, notes });

  showExpenses();
  updateSummary();
  expenseForm.reset();
});

function showExpenses() {
  list.innerHTML = "";

  expenses.forEach((e, i) => {
    const row = document.createElement("tr");
    if (e.amount > limit) row.className = "high";

    row.innerHTML = `
      <td>₹${e.amount}</td>
      <td>${e.category}</td>
      <td>${e.date}</td>
      <td>${e.notes}</td>
      <td><button onclick="removeExpense(${i})">Delete</button></td>
    `;

    list.appendChild(row);
  });
}

function removeExpense(i) {
  expenses.splice(i, 1);
  showExpenses();
  updateSummary();
}

function updateSummary() {
  total.textContent = expenses.reduce((s, e) => s + e.amount, 0);

  food.textContent = expenses
    .filter(e => e.category === "Food")
    .reduce((s, e) => s + e.amount, 0);

  travel.textContent = expenses
    .filter(e => e.category === "Travel")
    .reduce((s, e) => s + e.amount, 0);

  bills.textContent = expenses
    .filter(e => e.category === "Bills")
    .reduce((s, e) => s + e.amount, 0);

  others.textContent = expenses
    .filter(e => e.category === "Others")
    .reduce((s, e) => s + e.amount, 0);
}
