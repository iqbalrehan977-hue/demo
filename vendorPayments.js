/* ==========================================
   Green Autos
   Vendor Payments JS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {};
    const userName = document.getElementById("userName");
    const paymentTable = document.getElementById("paymentTable");

    if (userName) {
        userName.innerText = currentUser.name || "Vendor";
    }

    const payments = JSON.parse(localStorage.getItem("cashCollections")) || [];
    const vendorPayments = payments.filter(isCollectionAssignedToVendor);
    const normalizedPayments = vendorPayments.map(payment => ({
        ...payment,
        status: payment.status || (String(payment.remarks || "").toLowerCase().includes("pending") ? "Pending" : "Paid")
    }));

    const totalEarnings = normalizedPayments.reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
    const paidCount = normalizedPayments.filter(payment => payment.status === "Paid").length;
    const pendingCount = normalizedPayments.filter(payment => payment.status !== "Paid").length;

    const earningTotal = document.getElementById("earningTotal");
    const paymentCount = document.getElementById("paymentCount");
    const pendingPayments = document.getElementById("pendingPayments");

    if (earningTotal) {
        earningTotal.innerText = `Rs ${totalEarnings}`;
    }

    if (paymentCount) {
        paymentCount.innerText = vendorPayments.length;
    }

    if (pendingPayments) {
        pendingPayments.innerText = pendingCount;
    }

    if (!paymentTable) {
        return;
    }

    paymentTable.innerHTML = "";

    if (normalizedPayments.length === 0) {
        paymentTable.innerHTML = `
            <tr>
                <td colspan="5" class="text-center vendor-empty">No payment records yet.</td>
            </tr>
        `;
        return;
    }

    normalizedPayments.forEach((payment, index) => {
        paymentTable.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${payment.date || "-"}</td>
                <td>${getVehicleDisplayName(payment.vehicle || payment.vehicleId)}</td>
                <td>Rs ${payment.amount || 0}</td>
                <td><span class="badge bg-${payment.status === "Paid" ? "success" : payment.status === "Pending" ? "warning" : "secondary"}">${payment.status}</span></td>
            </tr>
        `;
    });
});
