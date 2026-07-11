/* ==========================================
   Green Autos
   Vendor Maintenance JS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};
    const userName = document.getElementById("userName");
    const vehicleSelect = document.getElementById("vehicleSelect");
    const maintenanceTable = document.getElementById("maintenanceTable");
    const maintenanceForm = document.getElementById("maintenanceForm");

    if (userName) {
        userName.innerText = currentUser.name || "Vendor";
    }

    const vehicles = JSON.parse(localStorage.getItem("vehicles")) || [];
    const fleetVehicles = JSON.parse(localStorage.getItem("fleetVehicles")) || [];
    const vendorVehicles = getVendorVehicles();
    const requests = JSON.parse(localStorage.getItem("maintenance")) || [];
    let vendorRequests = requests.filter(isMaintenanceForVendor);

    if (vehicleSelect) {
        vehicleSelect.innerHTML = `<option value="">Select Vehicle</option>`;
        vendorVehicles.forEach(vehicle => {
            vehicleSelect.innerHTML += `
                <option value="${vehicle.id}">${vehicle.name || vehicle.model || "Vehicle"}</option>
            `;
        });
    }

    function saveRequests() {
        localStorage.setItem("maintenance", JSON.stringify(requests));
    }

    function renderMaintenance() {
        maintenanceTable.innerHTML = "";

        if (vendorRequests.length === 0) {
            maintenanceTable.innerHTML = `
                <tr>
                    <td colspan="6" class="text-center vendor-empty">No maintenance requests yet.</td>
                </tr>
            `;
            return;
        }

        vendorRequests.forEach((request, index) => {
            maintenanceTable.innerHTML += `
                <tr>
                    <td>${index + 1}</td>
                    <td>${getVehicleDisplayName(request.vehicle || request.vehicleId || request.vehicleName)}</td>
                    <td>${request.issue || request.type || "-"}</td>
                    <td>${request.requestDate || request.date || "-"}</td>
                    <td><span class="badge bg-${request.status === "Completed" ? "success" : request.status === "In Progress" ? "warning" : "secondary"}">${request.status || "Pending"}</span></td>
                    <td>
                        <button class="btn btn-sm btn-success me-1" onclick="updateRequestStatus(${request.id})"><i class="bi bi-check2-circle"></i></button>
                        <button class="btn btn-sm btn-danger" onclick="deleteRequest(${request.id})"><i class="bi bi-trash"></i></button>
                    </td>
                </tr>
            `;
        });
    }

    window.updateRequestStatus = function (id) {
        const request = requests.find(item => item.id == id && isMaintenanceForVendor(item));
        if (!request) return;
        request.status = request.status === "Completed" ? "Pending" : "Completed";
        vendorRequests = requests.filter(isMaintenanceForVendor);
        saveRequests();
        renderMaintenance();
    };

    window.deleteRequest = function (id) {
        const index = requests.findIndex(item => item.id == id && isMaintenanceForVendor(item));
        if (index === -1) return;
        requests.splice(index, 1);
        vendorRequests = requests.filter(isMaintenanceForVendor);
        saveRequests();
        renderMaintenance();
    };

    if (maintenanceForm) {
        maintenanceForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const requestId = Date.now();
            const vehicleId = Number(document.getElementById("vehicleSelect").value);
            const vehicle = vendorVehicles.find(item => item.id == vehicleId) || {};
            const issue = document.getElementById("issue").value.trim();
            const requestDate = document.getElementById("requestDate").value;
            const cost = Number(document.getElementById("requestCost").value) || 0;
            const status = document.getElementById("requestStatus").value;

            if (!vehicleId || !issue || !requestDate) {
                alert("Please complete all request fields.");
                return;
            }

            const fleetIndex = getFleetVehicleIndexFromVehicle(vehicle);
            const newRequest = {
                id: requestId,
                vendorId: currentUser.id,
                vehicle: fleetIndex !== null ? fleetIndex : vehicle.id,
                vehicleId: vehicle.id,
                vehicleName: vehicle.name || vehicle.model || "Vehicle",
                issue: issue,
                type: issue,
                requestDate: requestDate,
                date: requestDate,
                cost: cost,
                status: status,
                description: `Vendor request: ${issue}`
            };

            requests.push(newRequest);
            vendorRequests = requests.filter(isMaintenanceForVendor);
            saveRequests();
            renderMaintenance();
            maintenanceForm.reset();
        });
    }

    renderMaintenance();
});
