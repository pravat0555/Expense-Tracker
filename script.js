
const expenseForm = document.getElementById("expenseForm");
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const category = document.getElementById("category");
const expenseDate = document.getElementById("expenseDate");

const expenseList = document.getElementById("expenseList");
const totalElement = document.getElementById("total");
const countElement = document.getElementById("count");
const averageElement = document.getElementById("average");

// Set today's date
expenseDate.value = new Date().toLocaleDateString("en-CA");

// Load data from Local Storage
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Category icons
const icons = {
    Food: "fa-utensils",
    Shopping: "fa-bag-shopping",
    Travel: "fa-car",
    Bills: "fa-file-invoice",
    Health: "fa-heart-pulse",
    Education: "fa-graduation-cap",
    Other: "fa-ellipsis"
};

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);
}

// Display expenses
function displayExpenses() {

    expenseList.innerHTML = "";

    let total = 0;

    if (expenses.length === 0) {
        expenseList.innerHTML = `
            <div class="empty">
                <i class="fa-solid fa-receipt"></i>
                <h3>No expenses yet</h3>
                <p>Your transactions will appear here.</p>
            </div>
        `;
    }

    expenses.forEach((expense, index) => {

        total += expense.amount;

        const item = document.createElement("div");
        item.className = "expense-item";

        const left = document.createElement("div");
        left.className = "expense-left";

        const icon = document.createElement("div");
        icon.className = "category-icon";

        const iconElement = document.createElement("i");
        iconElement.className =
            `fa-solid ${icons[expense.category] || icons.Other}`;

        icon.appendChild(iconElement);

        const details = document.createElement("div");
        details.className = "expense-details";

        const title = document.createElement("h4");
        title.textContent = expense.name;

        const date = document.createElement("p");
        date.textContent = `${expense.category} • ${expense.date}`;

        details.append(title, date);
        left.append(icon, details);

        const right = document.createElement("div");
        right.className = "expense-right";

        const amount = document.createElement("span");
        amount.className = "expense-amount";
        amount.textContent = formatCurrency(expense.amount);

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
        deleteBtn.title = "Delete expense";

        deleteBtn.addEventListener("click", () => {
            deleteExpense(index);
        });

        right.append(amount, deleteBtn);

        item.append(left, right);

        expenseList.appendChild(item);
    });

    // Calculate statistics
    const average = expenses.length > 0
        ? total / expenses.length
        : 0;

    totalElement.textContent = formatCurrency(total);
    countElement.textContent = expenses.length;
    averageElement.textContent = formatCurrency(average);

    // Save data
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Add new expense
expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);
    const selectedCategory = category.value;
    const date = expenseDate.value;

    if (
        !name ||
        !Number.isFinite(amount) ||
        amount <= 0 ||
        !date
    ) {
        alert("Please enter valid expense details!");
        return;
    }

    const expense = {
        name,
        amount,
        category: selectedCategory,
        date
    };

    expenses.unshift(expense);

    displayExpenses();

    expenseForm.reset();

    // Reset date to today
    expenseDate.value = new Date().toLocaleDateString("en-CA");
});

// Delete expense
function deleteExpense(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this expense?"
    );

    if (confirmDelete) {
        expenses.splice(index, 1);
        displayExpenses();
    }
}

// Initial rendering
displayExpenses();
