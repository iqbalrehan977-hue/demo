/* ==========================================
   Green Autos
   Vendor Service History JS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};
    const userName = document.getElementById("userName");
    const historyTable = document.getElementById("historyTable");

    if (userName) {
        userName.innerText = currentUser.name || "Vendor";
    }

    const requests = JSON.parse(localStorage.getItem("maintenance")) || [];
    const completed = requests.filter(request => isMaintenanceForVendor(request) && request.status === "Completed");

    if (!historyTable) {
        return;
    }

    historyTable.innerHTML = "";

    if (completed.length === 0) {
        historyTable.innerHTML = `
            <tr>
                <td colspan="6" class="text-center vendor-empty">No completed service records found.</td>
            </tr>
        `;
        return;
    }

    completed.forEach((item, index) => {
        historyTable.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${getVehicleDisplayName(item.vehicle || item.vehicleId || item.vehicleName)}</td>
                <td>${item.issue || item.type || "-"}</td>
                <td>${item.requestDate || item.date || "-"}</td>
                <td>Rs ${item.cost || 0}</td>
                <td><span class="badge bg-success">${item.status}</span></td>
            </tr>
        `;
    });
});
