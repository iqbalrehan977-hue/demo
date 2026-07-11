/* ==========================================
   Green Autos Fleet Management System
   Assignments Management
========================================== */

document.addEventListener("DOMContentLoaded", () => {

let assignments =
JSON.parse(localStorage.getItem("assignments")) || [];

let drivers =
JSON.parse(localStorage.getItem("drivers")) || [];

let vehicles =
JSON.parse(localStorage.getItem("fleetVehicles")) || [];


const assignmentForm =
document.getElementById("assignmentForm");

const assignmentTable =
document.getElementById("assignmentTable");

const searchInput =
document.getElementById("searchAssignment");

const driverSelect =
document.getElementById("driverSelect");

const vehicleSelect =
document.getElementById("vehicleSelect");

const totalAssignments =
document.getElementById("totalAssignments");

const activeAssignments =
document.getElementById("activeAssignments");

const completedAssignments =
document.getElementById("completedAssignments");



loadDrivers();
loadVehicles();

renderAssignments();



function loadDrivers() {

driverSelect.innerHTML =
'<option value="">Select Driver</option>';

drivers.forEach(driver => {

driverSelect.innerHTML += `
<option value="${driver.name}">
${driver.name}
</option>
`;

});

}



function loadVehicles() {

vehicleSelect.innerHTML =
'<option value="">Select Vehicle</option>';

vehicles.forEach(vehicle => {

vehicleSelect.innerHTML += `

<option value="${vehicle.id}">

${vehicle.name} (${vehicle.plate})

</option>

`;

});

}
/* ==========================================
   Save Assignment
========================================== */

assignmentForm.addEventListener("submit", function (e) {

e.preventDefault();

const assignmentId =
document.getElementById("assignmentId").value;

const selectedVehicle =
vehicles.find(v => v.id == vehicleSelect.value);

const assignment = {

id: assignmentId || Date.now(),

driver: driverSelect.value,

vehicleId: selectedVehicle.id,

vehicle: selectedVehicle.name,

plate: selectedVehicle.plate,

assignmentDate:
document.getElementById("assignmentDate").value,

returnDate:
document.getElementById("returnDate").value,

status:
document.getElementById("assignmentStatus").value,

remarks:
document.getElementById("remarks").value

};


if (assignmentId) {

const index =
assignments.findIndex(item => item.id == assignmentId);

assignments[index] = assignment;

}
else {

assignments.push(assignment);

}

if (selectedVehicle) {

selectedVehicle.status =
assignment.status === "Active"
? "Assigned"
: "Active";

localStorage.setItem(
"fleetVehicles",
JSON.stringify(vehicles)
);

}

localStorage.setItem(
"assignments",
JSON.stringify(assignments)
);


assignmentForm.reset();

document.getElementById("assignmentId").value = "";


bootstrap.Modal
.getInstance(
document.getElementById("assignmentModal")
)
.hide();


renderAssignments();

});
/* ==========================================
   Render Assignments
========================================== */

function renderAssignments() {

assignmentTable.innerHTML = "";

assignments.forEach((assignment, index) => {

assignmentTable.innerHTML += `

<tr>

<td>${index + 1}</td>

<td>${assignment.driver}</td>

<td>${assignment.vehicle} (${assignment.plate})</td>

<td>${assignment.assignmentDate}</td>

<td>${assignment.returnDate || "-"}</td>

<td>

<span class="badge ${assignment.status === "Active" ? "bg-success" : "bg-secondary"}">

${assignment.status}

</span>

</td>

<td>

<button
class="btn btn-sm btn-primary me-1"
onclick="editAssignment(${assignment.id})">

<i class="bi bi-pencil-fill"></i>

</button>

<button
class="btn btn-sm btn-danger"
onclick="deleteAssignment(${assignment.id})">

<i class="bi bi-trash-fill"></i>

</button>

</td>

</tr>

`;

});


totalAssignments.textContent =
assignments.length;

activeAssignments.textContent =
assignments.filter(a => a.status === "Active").length;

completedAssignments.textContent =
assignments.filter(a => a.status === "Completed").length;

}
/* ==========================================
   Edit Assignment
========================================== */

window.editAssignment = function (id) {

const assignment =
assignments.find(item => item.id == id);

if (!assignment) return;

document.getElementById("assignmentId").value =
assignment.id;

driverSelect.value =
assignment.driver;

vehicleSelect.value =
assignment.vehicleId;

document.getElementById("assignmentDate").value =
assignment.assignmentDate;

document.getElementById("returnDate").value =
assignment.returnDate;

document.getElementById("assignmentStatus").value =
assignment.status;

document.getElementById("remarks").value =
assignment.remarks;

new bootstrap.Modal(
document.getElementById("assignmentModal")
).show();

};



/* ==========================================
   Delete Assignment
========================================== */

window.deleteAssignment = function (id) {

if (!confirm("Are you sure you want to delete this assignment?"))
return;

assignments =
assignments.filter(item => item.id != id);

localStorage.setItem(
"assignments",
JSON.stringify(assignments)
);

renderAssignments();

};



/* ==========================================
   Search Assignment
========================================== */

searchInput.addEventListener("keyup", function () {

const keyword =
this.value.toLowerCase();

const rows =
assignmentTable.querySelectorAll("tr");

rows.forEach(row => {

const text =
row.innerText.toLowerCase();

row.style.display =
text.includes(keyword) ? "" : "none";

});

});


/* ==========================================
   Activity Log (Optional)
========================================== */

function logAssignmentActivity(action, assignment) {

if (typeof logActivity === "function") {

logActivity(
`${action}: ${assignment.driver} → ${assignment.vehicle}`
);

}

}

});