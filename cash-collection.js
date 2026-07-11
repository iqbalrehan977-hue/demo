/* ==========================================
   Green Autos Fleet Management System
   Cash Collection Management
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       HTML Elements
    ========================== */

    const cashForm =
        document.getElementById("cashForm");

    const cashTable =
        document.getElementById("cashTable");

    const searchCash =
        document.getElementById("searchCash");

    const vehicleSelect =
        document.getElementById("cashVehicle");

    const driverSelect =
        document.getElementById("cashDriver");



    /* ==========================
       Local Storage
    ========================== */

    let collections =
        JSON.parse(localStorage.getItem("cashCollections")) || [];

    let vehicles =
        JSON.parse(localStorage.getItem("vehicles")) || [];

    let drivers =
        JSON.parse(localStorage.getItem("drivers")) || [];



    /* ==========================
       Edit Variables
    ========================== */

    let editMode = false;

    let editId = null;



    /* ==========================
       Initial Load
    ========================== */

    loadVehicles();

    loadDrivers();

    displayCollections();



    /* ==========================
       Load Vehicles
    ========================== */

    function loadVehicles() {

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
       Load Drivers
    ========================== */

    function loadDrivers() {

        if (!driverSelect) return;

        driverSelect.innerHTML =
            `<option value="">Select Driver</option>`;

        drivers =
            JSON.parse(localStorage.getItem("drivers")) || [];

        drivers.forEach(driver => {

            if (driver.status === "Active") {

                driverSelect.innerHTML += `

                <option value="${driver.name}">
                    ${driver.name}
                </option>

                `;

            }

        });

    }



    /* ==========================
       Search Collection
    ========================== */

    searchCash.addEventListener("keyup", () => {

        let value =
            searchCash.value.toLowerCase();

        let filtered = collections.filter(item =>

            item.driver.toLowerCase().includes(value)

            ||

            item.vehicle.toLowerCase().includes(value)

            ||

            item.date.toLowerCase().includes(value)

        );

        displayCollections(filtered);

    });



    /* ==========================
       Display Collections
    ========================== */

    function displayCollections(data = collections) {

        cashTable.innerHTML = "";

        if (data.length === 0) {

            cashTable.innerHTML = `

            <tr>

                <td colspan="7" class="text-center">

                    No Cash Collection Found

                </td>

            </tr>

            `;

            return;

        }

        data.forEach((item, index) => {

            cashTable.innerHTML += `

            <tr>

                <td>${index + 1}</td>

                <td>${item.date}</td>

                <td>${item.vehicle}</td>

                <td>${item.driver}</td>

                <td>Rs. ${item.amount}</td>

                <td>${item.remarks}</td>

                <td>

                    <button
                    class="btn btn-primary btn-sm"
                    onclick="editCash(${item.id})">

                    <i class="bi bi-pencil"></i>

                    </button>

                    <button
                    class="btn btn-danger btn-sm"
                    onclick="deleteCash(${item.id})">

                    <i class="bi bi-trash"></i>

                    </button>

                </td>

            </tr>

            `;

        });

    }
    /* ==========================================
   SAVE / UPDATE CASH COLLECTION
========================================== */

window.saveCash = function () {

    let date =
        document.getElementById("cashDate").value;

    let vehicle =
        document.getElementById("cashVehicle").value;

    let driver =
        document.getElementById("cashDriver").value;

    let amount =
        document.getElementById("cashAmount").value;

    let remarks =
        document.getElementById("cashRemarks").value.trim();



    /* ==========================
       Validation
    ========================== */

    if (date === "") {

        alert("Please select collection date.");

        return;

    }

    if (vehicle === "") {

        alert("Please select vehicle.");

        return;

    }

    if (driver === "") {

        alert("Please select driver.");

        return;

    }

    if (amount === "") {

        alert("Please enter collection amount.");

        return;

    }



    /* ==========================
       Collection Object
    ========================== */

    let collection = {

        id: editMode ? editId : Date.now(),

        date: date,

        vehicle: vehicle,

        driver: driver,

        amount: amount,

        remarks: remarks

    };



    /* ==========================
       Update
    ========================== */

    if (editMode) {

        collections = collections.map(item =>

            item.id === editId ? collection : item

        );

        editMode = false;

        editId = null;

    }

    /* ==========================
       Add New
    ========================== */

    else {

        collections.push(collection);

    }



    /* ==========================
       Save LocalStorage
    ========================== */

    localStorage.setItem(

        "cashCollections",

        JSON.stringify(collections)

    );



    /* ==========================
       Refresh Table
    ========================== */

    displayCollections();



    /* ==========================
       Reset Form
    ========================== */

    cashForm.reset();



    /* ==========================
       Close Modal
    ========================== */

    let modal = bootstrap.Modal.getInstance(

        document.getElementById("cashModal")

    );

    if (modal) {

        modal.hide();

    }



    /* ==========================
       Activity Log
    ========================== */

    addActivityLog(

        "Cash Collection",

        editMode

            ? "Cash Collection Updated"

            : "Cash Collection Added"

    );

};
/* ==========================================
   EDIT CASH COLLECTION
========================================== */

window.editCash = function (id) {

    let collection = collections.find(item => item.id === id);

    if (!collection) return;

    editMode = true;
    editId = id;

    document.getElementById("cashDate").value =
        collection.date;

    document.getElementById("cashVehicle").value =
        collection.vehicle;

    document.getElementById("cashDriver").value =
        collection.driver;

    document.getElementById("cashAmount").value =
        collection.amount;

    document.getElementById("cashRemarks").value =
        collection.remarks;

    let modal = new bootstrap.Modal(
        document.getElementById("cashModal")
    );

    modal.show();

};



/* ==========================================
   DELETE CASH COLLECTION
========================================== */

window.deleteCash = function (id) {

    if (!confirm("Are you sure you want to delete this collection?"))
        return;

    collections = collections.filter(item => item.id !== id);

    localStorage.setItem(
        "cashCollections",
        JSON.stringify(collections)
    );

    displayCollections();

    addActivityLog(
        "Cash Collection",
        "Cash Collection Deleted"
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

document.addEventListener("DOMContentLoaded", () => {

    let vehicles = JSON.parse(localStorage.getItem("fleetVehicles")) || [];
    let drivers = JSON.parse(localStorage.getItem("drivers")) || [];


    let vehicleSelect = document.getElementById("cashVehicle");
    let driverSelect = document.getElementById("cashDriver");


    if (vehicleSelect) {

        vehicles.forEach(vehicle => {

            let option = document.createElement("option");

            option.value = vehicle.id;
            option.textContent = vehicle.name + " - " + vehicle.number;

            vehicleSelect.appendChild(option);

        });

    }


    if (driverSelect) {

        drivers.forEach(driver => {

            let option = document.createElement("option");

            option.value = driver.id;
            option.textContent = driver.name;

            driverSelect.appendChild(option);

        });

    }

});



/* ==========================================
   END OF FILE
========================================== */

});