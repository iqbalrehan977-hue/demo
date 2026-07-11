/* ==========================================
   Green Autos Fleet Management System
   Drivers Management
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    let driverForm = document.getElementById("driverForm");
    let driverTable = document.getElementById("driverTable");
    let searchDriver = document.getElementById("searchDriver");
    let vehicleSelect = document.getElementById("assignedVehicle");

    let drivers =
        JSON.parse(localStorage.getItem("drivers")) || [];

    let vehicles =
        JSON.parse(localStorage.getItem("vehicles")) || [];

    let editMode = false;
    let editId = null;

    loadVehicles();
    displayDrivers();

    /* ==========================
       LOAD VEHICLES
    ========================== */

    function loadVehicles() {

        vehicleSelect.innerHTML =
            '<option value="">Select Vehicle</option>';

        vehicles.forEach(vehicle => {

            vehicleSelect.innerHTML += `
                <option value="${vehicle.plate}">
                    ${vehicle.plate} - ${vehicle.name}
                </option>
            `;

        });

    }

    /* ==========================
       DISPLAY DRIVERS
    ========================== */

    function displayDrivers(data = drivers) {

        driverTable.innerHTML = "";

        if (data.length === 0) {

            driverTable.innerHTML = `
                <tr>
                    <td colspan="8" class="text-center">
                        No Driver Found
                    </td>
                </tr>
            `;

            return;

        }

        data.forEach((driver, index) => {

            driverTable.innerHTML += `

            <tr>

                <td>${index + 1}</td>

                <td>${driver.name}</td>

                <td>${driver.phone}</td>

                <td>${driver.cnic}</td>

                <td>${driver.license}</td>

                <td>${driver.vehicle}</td>

                <td>

                    <span class="badge bg-success">

                        ${driver.status}

                    </span>

                </td>

                <td>

                    <button
                        class="btn btn-primary btn-sm"
                        onclick="editDriver(${driver.id})">

                        <i class="bi bi-pencil"></i>

                    </button>

                    <button
                        class="btn btn-danger btn-sm"
                        onclick="deleteDriver(${driver.id})">

                        <i class="bi bi-trash"></i>

                    </button>

                </td>

            </tr>

            `;

        });

    }

    /* ==========================
       SEARCH
    ========================== */

    searchDriver.addEventListener("keyup", () => {

        let value =
            searchDriver.value.toLowerCase();

        let result =
            drivers.filter(driver =>

                driver.name.toLowerCase().includes(value)

                ||

                driver.cnic.toLowerCase().includes(value)

            );

        displayDrivers(result);

    });

    /* ==========================
       SAVE DRIVER
    ========================== */

window.saveDriver = function () {

    let name = document.getElementById("driverName").value.trim();
    let phone = document.getElementById("driverPhone").value.trim();
    let cnic = document.getElementById("driverCNIC").value.trim();
    let license = document.getElementById("driverLicense").value.trim();
    let vehicle = document.getElementById("assignedVehicle").value;
    let status = document.getElementById("driverStatus").value;

    /* ==========================
       Validation
    ========================== */

    if (name === "") {
        alert("Driver Name is required.");
        return;
    }

    if (phone === "") {
        alert("Phone Number is required.");
        return;
    }

    if (cnic === "") {
        alert("CNIC Number is required.");
        return;
    }

    if (license === "") {
        alert("License Number is required.");
        return;
    }

    if (vehicle === "") {
        alert("Please select a vehicle.");
        return;
    }

    let driver = {

        id: editMode ? editId : Date.now(),

        name: name,

        phone: phone,

        cnic: cnic,

        license: license,

        vehicle: vehicle,

        status: status

    };

    if (editMode) {

        drivers = drivers.map(item =>
            item.id === editId ? driver : item
        );

        editMode = false;
        editId = null;

    } else {

        drivers.push(driver);

    }

    localStorage.setItem(
        "drivers",
        JSON.stringify(drivers)
    );

    displayDrivers();

    driverForm.reset();

    let modal = bootstrap.Modal.getInstance(
        document.getElementById("driverModal")
    );

    if (modal) {
        modal.hide();
    }

};

   

    /* ==========================
       EDIT DRIVER
    ========================== */

    window.editDriver = function (id) {

        let driver =
            drivers.find(item => item.id === id);

        if (!driver) return;

        editMode = true;
        editId = id;

        document.getElementById("driverName").value =
            driver.name;

        document.getElementById("driverPhone").value =
            driver.phone;

        document.getElementById("driverCNIC").value =
            driver.cnic;

        document.getElementById("driverLicense").value =
            driver.license;

        document.getElementById("assignedVehicle").value =
            driver.vehicle;

        document.getElementById("driverStatus").value =
            driver.status;

        new bootstrap.Modal(
            document.getElementById("driverModal")
        ).show();

    };

    /* ==========================
       DELETE DRIVER
    ========================== */

    window.deleteDriver = function (id) {

        if (!confirm("Delete this driver?")) return;

        drivers = drivers.filter(item => item.id !== id);

        localStorage.setItem(
            "drivers",
            JSON.stringify(drivers)
        );

        displayDrivers();

    };

});