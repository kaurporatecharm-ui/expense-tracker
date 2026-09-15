// Get the expense name input
const expenseName = document.getElementById("expenseName");

// Get the amount input
const expenseAmount = document.getElementById("expenseAmount");

// Get the category select box
const expenseCategory = document.getElementById("expenseCategory");

// Get the date input
const expenseDate = document.getElementById("expenseDate");

// Get the expense list container
const expenseList = document.getElementById("expenseList");

// Get total amount element
const totalAmount = document.getElementById("totalAmount");

// Get expense count element
const expenseCount = document.getElementById("expenseCount");


// Load previously saved expenses
let expenses =
    JSON.parse(localStorage.getItem("expenses")) || [];


// Display expenses when website loads
displayExpenses();


// Function to add a new expense
function addExpense() {

    // Get values entered by the user
    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);
    const category = expenseCategory.value;
    const date = expenseDate.value;


    // Check whether required fields are filled
    if (name === "" || amount <= 0 || date === "") {

        alert("Please enter valid expense details.");

        return;
    }


    // Create expense object
    const expense = {

        // Create unique ID
        id: Date.now(),

        // Store expense name
        name: name,

        // Store amount
        amount: amount,

        // Store category
        category: category,

        // Store date
        date: date
    };


    // Add expense to array
    expenses.push(expense);


    // Save expenses
    saveExpenses();


    // Refresh expense list
    displayExpenses();


    // Clear input fields
    expenseName.value = "";

    expenseAmount.value = "";

    expenseDate.value = "";
}


// Function to display expenses
function displayExpenses() {

    // Clear old list
    expenseList.innerHTML = "";


    // Loop through expenses
    expenses.forEach(function(expense) {

        // Create expense container
        const div = document.createElement("div");

        // Add CSS class
        div.classList.add("expense");


        // Create information section
        const info = document.createElement("div");

        // Add CSS class
        info.classList.add("expense-info");


        // Create expense heading
        const title = document.createElement("h3");

        // Put expense name
        title.textContent = expense.name;


        // Create details paragraph
        const details = document.createElement("p");

        // Show category and date
        details.textContent =
            `${expense.category} • ${expense.date}`;


        // Add title to information section
        info.appendChild(title);


        // Add details to information section
        info.appendChild(details);


        // Create amount element
        const amount = document.createElement("strong");

        // Display amount
        amount.textContent = `₹${expense.amount}`;


        // Create delete button
        const deleteButton =
            document.createElement("button");


        // Button text
        deleteButton.textContent = "Delete 🗑️";


        // Add CSS class
        deleteButton.classList.add("delete-button");


        // Delete expense when clicked
        deleteButton.onclick = function() {

            deleteExpense(expense.id);

        };


        // Add information to expense
        div.appendChild(info);


        // Add amount
        div.appendChild(amount);


        // Add delete button
        div.appendChild(deleteButton);


        // Add complete expense to list
        expenseList.appendChild(div);

    });


    // Update summary
    updateSummary();
}


// Function to delete expense
function deleteExpense(id) {

    // Keep all expenses except selected one
    expenses = expenses.filter(function(expense) {

        return expense.id !== id;

    });


    // Save updated expenses
    saveExpenses();


    // Refresh display
    displayExpenses();
}


// Function to update total and count
function updateSummary() {

    // Calculate total amount
    const total = expenses.reduce(
        function(sum, expense) {

            return sum + expense.amount;

        },
        0
    );


    // Display total
    totalAmount.textContent = `₹${total}`;


    // Display number of expenses
    expenseCount.textContent = expenses.length;
}


// Function to save expenses
function saveExpenses() {

    // Convert array to JSON
    // and save it in browser storage
    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );
}