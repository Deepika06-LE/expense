let expenses = [];

const balanceDisplay = document.getElementById("balance");
const expenseList = document.getElementById("expense-list");
const addBtn = document.getElementById("add-btn");

addBtn.addEventListener("click", () => {
    const nameInput = document.getElementById("expense-name");
    const amountInput = document.getElementById("expense-amount");

    const name = nameInput.value.trim();
    const amount = parseFloat(amountInput.value);

    if (name === "" || isNaN(amount)) {
        alert("Please enter a valid name and amount!");
        return;
    }

    expenses.push({ name, amount });
    updateUI();

    nameInput.value = "";
    amountInput.value = "";
});

function updateUI() {
    expenseList.innerHTML = "";
    let total = 0;

    expenses.forEach((exp, index) => {
        total += exp.amount;

        const li = document.createElement("li");
        li.innerHTML = `
            ${exp.name} — ₹${exp.amount.toFixed(2)}
            <button onclick="removeExpense(${index})">Delete</button>
        `;
        expenseList.appendChild(li);
    });

    balanceDisplay.textContent = `₹${total.toFixed(2)}`;
}

function removeExpense(index) {
    expenses.splice(index, 1);
    updateUI();
}
