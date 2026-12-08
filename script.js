
const addButton = document.querySelector("button");
const expenseName = document.getElementById("expense-name");
const amount = document.getElementById("amount");
const category = document.getElementById("category");
const expensesList = document.querySelector(".expenses-list");

let expenses = [];

addButton.addEventListener("click", function () {
    const name = expenseName.value.trim();
    const expenseAmount = Number(amount.value);
    const expenseCategory = category.value.trim();

    if (name === "" || amount.value === "" || expenseCategory === "" || expenseAmount <= 0) {
        alert("Please enter valid expense details.");
        return;
    }

    expenses.push({
        name: name,
        amount: expenseAmount,
        category: expenseCategory
    });

    displayExpenses();

    expenseName.value = "";
    amount.value = "";
    category.value = "";
});

function displayExpenses() {
    expensesList.innerHTML = "<h2>Your Expenses</h2>";

    expenses.forEach(function (expense) {
        const item = document.createElement("p");
        item.textContent = `${expense.name} - KSh ${expense.amount} (${expense.category})`;
        expensesList.appendChild(item);
    });
}
