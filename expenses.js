/* ==========================================
   Green Autos Fleet Management System
   Expenses Management
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       HTML Elements
    ========================== */

    const expenseForm =
        document.getElementById("expenseForm");

    const expenseTable =
        document.getElementById("expenseTable");

    const searchExpense =
        document.getElementById("searchExpense");

    const vehicleSelect =
        document.getElementById("expenseVehicle");



    /* ==========================
       Local Storage
    ========================== */

    let expenses =
        JSON.parse(localStorage.getItem("expenses")) || [];

    let vehicles =
        JSON.parse(localStorage.getItem("vehicles")) || [];



    /* ==========================
       Edit Variables
    ========================== */

    let editMode = false;

    let editId = null;



    /* ==========================
       Initial Load
    ========================== */

    loadVehicles();

    displayExpenses();



    /* ==========================
       Load Vehicles
    ========================== */

    function loadVehicles() {

        if (!vehicleSelect) return;

        vehicleSelect.innerHTML =
            `<option value="">Select Vehicle</option>`;

        vehicles.forEach(vehicle => {

            vehicleSelect.innerHTML += `

            <option value="${vehicle.number}">

                ${vehicle.number} - ${vehicle.name}

            </option>

            `;

        });

    }



    /* ==========================
       Search Expense
    ========================== */

    if (searchExpense) {

        searchExpense.addEventListener("keyup", () => {

            let value =
                searchExpense.value.toLowerCase();

            let filtered = expenses.filter(expense =>

                expense.category.toLowerCase().includes(value)

                ||

                expense.vehicle.toLowerCase().includes(value)

                ||

                expense.description.toLowerCase().includes(value)

            );

            displayExpenses(filtered);

        });

    }



    /* ==========================
       Display Expenses
    ========================== */

    function displayExpenses(data = expenses) {

        expenseTable.innerHTML = "";

        if (data.length === 0) {

            expenseTable.innerHTML = `

            <tr>

                <td colspan="6" class="text-center">

                    No Expense Found

                </td>

            </tr>

            `;

            return;

        }

        data.forEach((expense, index) => {

            expenseTable.innerHTML += `

            <tr>

                <td>${index + 1}</td>

                <td>${expense.date}</td>

                <td>${expense.category}</td>

                <td>${expense.description}</td>

                <td>Rs. ${expense.amount}</td>

                <td>

                    <button
                    class="btn btn-primary btn-sm"
                    onclick="editExpense(${expense.id})">

                    <i class="bi bi-pencil"></i>

                    </button>

                    <button
                    class="btn btn-danger btn-sm"
                    onclick="deleteExpense(${expense.id})">

                    <i class="bi bi-trash"></i>

                    </button>

                </td>

            </tr>

            `;

        });

    }
    /* ==========================================
   SAVE / UPDATE EXPENSE
========================================== */

window.saveExpense = function () {

    let date =
        document.getElementById("expenseDate").value;

    let category =
        document.getElementById("expenseCategory").value;

    let amount =
        document.getElementById("expenseAmount").value;

    let vehicle =
        document.getElementById("expenseVehicle").value;

    let description =
        document.getElementById("expenseDescription").value.trim();



    /* ==========================
       Validation
    ========================== */

    if (date === "") {

        alert("Please select expense date.");

        return;

    }

    if (category === "") {

        alert("Please select expense category.");

        return;

    }

    if (amount === "") {

        alert("Please enter expense amount.");

        return;

    }

    if (vehicle === "") {

        alert("Please select vehicle.");

        return;

    }



    /* ==========================
       Expense Object
    ========================== */

    let expense = {

        id: editMode ? editId : Date.now(),

        date: date,

        category: category,

        amount: amount,

        vehicle: vehicle,

        description: description

    };



    /* ==========================
       Update Expense
    ========================== */

    if (editMode) {

        expenses = expenses.map(item =>

            item.id === editId ? expense : item

        );

        editMode = false;

        editId = null;

    }

    /* ==========================
       Add Expense
    ========================== */

    else {

        expenses.push(expense);

    }



    /* ==========================
       Save Local Storage
    ========================== */

    localStorage.setItem(

        "expenses",

        JSON.stringify(expenses)

    );



    /* ==========================
       Refresh Table
    ========================== */

    displayExpenses();



    /* ==========================
       Reset Form
    ========================== */

    expenseForm.reset();



    /* ==========================
       Close Modal
    ========================== */

    let modal = bootstrap.Modal.getInstance(

        document.getElementById("expenseModal")

    );

    if (modal) {

        modal.hide();

    }



    /* ==========================
       Activity Log
    ========================== */

    addActivityLog(

        "Expense",

        editMode

            ? "Expense Updated"

            : "Expense Added"

    );

};
/* ==========================================
   EDIT EXPENSE
========================================== */

window.editExpense = function (id) {

    let expense = expenses.find(item => item.id === id);

    if (!expense) return;

    editMode = true;
    editId = id;

    document.getElementById("expenseDate").value =
        expense.date;

    document.getElementById("expenseCategory").value =
        expense.category;

    document.getElementById("expenseAmount").value =
        expense.amount;

    document.getElementById("expenseVehicle").value =
        expense.vehicle;

    document.getElementById("expenseDescription").value =
        expense.description;

    let modal = new bootstrap.Modal(
        document.getElementById("expenseModal")
    );

    modal.show();

};



/* ==========================================
   DELETE EXPENSE
========================================== */

window.deleteExpense = function (id) {

    if (!confirm("Delete this expense?")) return;

    expenses = expenses.filter(item => item.id !== id);

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    displayExpenses();

    addActivityLog(
        "Expense",
        "Expense Deleted"
    );

};



/* ==========================================
   ACTIVITY LOG
========================================== */

function addActivityLog(type, message) {

    let logs =
        JSON.parse(localStorage.getItem("activityLogs")) || [];

    let currentUser =
        JSON.parse(localStorage.getItem("currentUser"));

    logs.push({

        id: Date.now(),

        type: type,

        user: currentUser
            ? currentUser.name
            : "Admin",

        message: message,

        date: new Date().toLocaleString()

    });

    localStorage.setItem(
        "activityLogs",
        JSON.stringify(logs)
    );

}



/* ==========================================
   END OF FILE
========================================== */

});