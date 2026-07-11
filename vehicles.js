/* ==========================================
   Green Autos Fleet Management System
   Vehicles Management
========================================== */


document.addEventListener("DOMContentLoaded",()=>{

    /* ==========================
       HTML Elements
    ========================== */

    const vehicleForm =
        document.getElementById("vehicleForm");

    const vehicleTable =
        document.getElementById("vehicleTable");

    const searchVehicle =
        document.getElementById("searchVehicle");

    const driverSelect =
        document.getElementById("vehicleDriver");



const vendorSelect =
    document.getElementById("vehicleVendor");

    /* ==========================
       Local Storage Data
    ========================== */

    let vehicles =
        JSON.parse(localStorage.getItem("vehicles")) || [];

    let drivers =
        JSON.parse(localStorage.getItem("drivers")) || [];



    /* ==========================
       Edit Variables
    ========================== */

    let editMode = false;

    let editVehicleId = null;



    /* ==========================
       Initial Load
    ========================== */

    loadDrivers();

loadVendors();

displayVehicles();



    /* ==========================
       Load Driver Dropdown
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


    // ===============================
// Load Vendors Dropdown
// ===============================

function loadVendors(){

    let vendorSelect =
    document.getElementById("vehicleVendor");

    if(!vendorSelect){
        return;
    }

    let vendors =
    JSON.parse(localStorage.getItem("vendors")) || [];

    vendorSelect.innerHTML = `
        <option value="">
            Select Owner
        </option>
    `;

    vendors.forEach(vendor => {

        vendorSelect.innerHTML += `
            <option value="${vendor.id}">
                ${vendor.name}
            </option>
        `;

    });

}


    /* ==========================
       Search Vehicle
    ========================== */

    if (searchVehicle) {

        searchVehicle.addEventListener("keyup", () => {

            let value =
                searchVehicle.value.toLowerCase();

            let filtered = vehicles.filter(vehicle =>

                vehicle.name.toLowerCase().includes(value)

                ||

                vehicle.number.toLowerCase().includes(value)

                ||

                vehicle.model.toLowerCase().includes(value)

            );

            displayVehicles(filtered);

        });

    }



    /* ==========================
       Display Vehicles
    ========================== */

    function displayVehicles(data = vehicles) {

        vehicleTable.innerHTML = "";

        if (data.length === 0) {

            vehicleTable.innerHTML = `

            <tr>

                <td colspan="8"
                    class="text-center">

                    No Vehicle Found

                </td>

            </tr>

            `;

            return;

        }

        data.forEach((vehicle, index) => {

            vehicleTable.innerHTML += `

            <tr>

                <td>${index + 1}</td>

                <td>${vehicle.name}</td>

                <td>${vehicle.number}</td>

                <td>${vehicle.model}</td>

                <td>${vehicle.driver || "-"}</td>

                <td>
${
    (
        JSON.parse(localStorage.getItem("vendors")) || []
    ).find(v => v.id == vehicle.vendorId)?.name || "-"
}
</td>

                <td>

                    <span class="badge bg-${vehicle.status === "Active" ? "success" : "danger"}">

                        ${vehicle.status}

                    </span>

                </td>

                <td>

                    <button
                        class="btn btn-primary btn-sm"
                        onclick="editVehicle(${vehicle.id})">

                        <i class="bi bi-pencil"></i>

                    </button>

                    <button
                        class="btn btn-danger btn-sm"
                        onclick="deleteVehicle(${vehicle.id})">

                        <i class="bi bi-trash"></i>

                    </button>

                </td>

            </tr>

            `;

        });

    }
    /* ==========================================
   SAVE / UPDATE VEHICLE
========================================== */

window.saveVehicle = function () {

    let name =
        document.getElementById("vehicleName").value.trim();

    let number =
        document.getElementById("vehicleNumber").value.trim();

    let model =
        document.getElementById("vehicleModel").value.trim();

    let year =
        document.getElementById("vehicleYear").value;

    let driver =
        document.getElementById("vehicleDriver").value;

    let status =
        document.getElementById("vehicleStatus").value;
          
      let vendorId =
    document.getElementById("vehicleVendor").value;



    /* ==========================
       Validation
    ========================== */

    if (name === "") {

        alert("Vehicle Name is required");

        return;

    }

    if (number === "") {

        alert("Vehicle Number is required");

        return;

    }



    /* ==========================
       Update Vehicle
    ========================== */

    if (editMode) {

        vehicles = vehicles.map(vehicle => {

            if (vehicle.id === editVehicleId) {

                return {

                    ...vehicle,

                    name: name,

                    number: number,

                    model: model,

                    year: year,

                    driver: driver,

                    status: status,
                  
                    vendorId: vendorId,

                    updatedAt:
                        new Date().toLocaleString()

                };

            }

            return vehicle;

        });

        editMode = false;

        editVehicleId = null;

    }

    /* ==========================
       Add Vehicle
    ========================== */

    else {

       vehicles.push({

    id: Date.now(),

    name: name,

    number: number,

    model: model,

    year: year,

    driver: driver,

    status: status,

    vendorId: vendorId,

    createdAt:
        new Date().toLocaleString()

});

    }



    /* ==========================
       Save LocalStorage
    ========================== */

    localStorage.setItem(

        "vehicles",

        JSON.stringify(vehicles)

    );



    /* ==========================
       Refresh Table
    ========================== */

    displayVehicles();



    /* ==========================
       Reset Form
    ========================== */

    vehicleForm.reset();

loadDrivers();
loadVendors();
    /* ==========================
       Reload Driver Dropdown
    ========================== */

    loadDrivers();



    /* ==========================
       Close Modal
    ========================== */

    const modal = bootstrap.Modal.getInstance(

        document.getElementById("vehicleModal")

    );

    if (modal) {

        modal.hide();

    }



    /* ==========================
       Activity Log
    ========================== */

    addActivityLog(

        "Vehicle",

        editMode

            ? "Vehicle Updated"

            : "Vehicle Added"

    );

};
/* ==========================================
   EDIT VEHICLE
========================================== */

window.editVehicle = function (id) {

    const vehicle = vehicles.find(v => v.id === id);

    if (!vehicle) return;

    editMode = true;
    editVehicleId = id;

    document.getElementById("vehicleName").value = vehicle.name;
    document.getElementById("vehicleNumber").value = vehicle.number;
    document.getElementById("vehicleModel").value = vehicle.model;
    document.getElementById("vehicleYear").value = vehicle.year;
    document.getElementById("vehicleDriver").value = vehicle.driver;
    document.getElementById("vehicleStatus").value = vehicle.status;
    document.getElementById("vehicleVendor").value =
    vehicle.vendorId || "";

    const modal = new bootstrap.Modal(
        document.getElementById("vehicleModal")
    );

    modal.show();

};



/* ==========================================
   DELETE VEHICLE
========================================== */

window.deleteVehicle = function (id) {

    if (!confirm("Delete this vehicle?")) return;

    vehicles = vehicles.filter(vehicle => vehicle.id !== id);

    localStorage.setItem(
        "vehicles",
        JSON.stringify(vehicles)
    );

    displayVehicles();

    addActivityLog(
        "Vehicle",
        "Vehicle Deleted"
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
   END
========================================== */

});