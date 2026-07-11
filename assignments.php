<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>Assignments | Green Autos</title>

<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/css/bootstrap.min.css" rel="stylesheet">

<link rel="stylesheet"
href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css">

<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="css/dashboard.css">
<link rel="stylesheet" href="css/sidebar.css">
<link rel="stylesheet" href="css/table.css">

</head>

<body>

<div class="wrapper">

<!-- Sidebar -->

<aside class="sidebar">

<div class="logo">

<h3>

<i class="bi bi-truck"></i>

Green Autos

</h3>

</div>

<ul>

<li onclick="location.href='admin.php'">

<i class="bi bi-grid-fill"></i>

Dashboard

</li>

<li onclick="location.href='vehicles.php'">

<i class="bi bi-car-front-fill"></i>

Vehicles

</li>

<li onclick="location.href='drivers.php'">

<i class="bi bi-person-fill"></i>

Drivers

</li>

<li class="active">

<i class="bi bi-list-task"></i>

Assignments

</li>

<li onclick="location.href='expenses.php'">

<i class="bi bi-cash-stack"></i>

Expenses

</li>

<li onclick="location.href='maintenance.php'">

<i class="bi bi-tools"></i>

Maintenance

</li>

<li onclick="location.href='cash-collection.php'">

<i class="bi bi-wallet2"></i>

Cash Collection

</li>

<li onclick="location.href='reports.php'">

<i class="bi bi-bar-chart-fill"></i>

Reports

</li>

</ul>

</aside>

<!-- Main -->

<main class="main">

<header class="navbar-custom">
       

    <button id="sidebarToggle" class="sidebar-toggle">
    <i class="bi bi-list"></i>
</button>



<h4>

Assignments

</h4>

<div class="user-profile">

<div>

<h6 id="profileName">

Admin

</h6>

<small>

Administrator

</small>

</div>

<img src="https://i.pravatar.cc/100">

</div>

</header>

<div class="content">
    <!-- Page Heading -->

<div class="d-flex justify-content-between align-items-center mb-4">

<h2>

<i class="bi bi-list-task"></i>

Vehicle Assignments

</h2>

<button
class="btn btn-success"
data-bs-toggle="modal"
data-bs-target="#assignmentModal">

<i class="bi bi-plus-circle"></i>

New Assignment

</button>

</div>



<!-- Dashboard Cards -->

<div class="row g-4 mb-4">

<div class="col-md-4">

<div class="dashboard-card">

<i class="bi bi-list-check"></i>

<div>

<h3 id="totalAssignments">0</h3>

<p>Total Assignments</p>

</div>

</div>

</div>

<div class="col-md-4">

<div class="dashboard-card">

<i class="bi bi-check-circle-fill"></i>

<div>

<h3 id="activeAssignments">0</h3>

<p>Active</p>

</div>

</div>

</div>

<div class="col-md-4">

<div class="dashboard-card">

<i class="bi bi-flag-fill"></i>

<div>

<h3 id="completedAssignments">0</h3>

<p>Completed</p>

</div>

</div>

</div>

</div>



<!-- Search -->

<div class="card shadow-sm mb-4">

<div class="card-body">

<input
type="text"
id="searchAssignment"
class="form-control"
placeholder="Search by Driver or Vehicle">

</div>

</div>



<!-- Assignment Table -->

<div class="card shadow-sm">

<div class="card-header">

<h5 class="mb-0">

Assignment List

</h5>

</div>

<div class="table-responsive">

<table class="table table-hover align-middle mb-0">

<thead class="table-dark">

<tr>

<th>#</th>

<th>Driver</th>

<th>Vehicle</th>

<th>Assignment Date</th>

<th>Return Date</th>

<th>Status</th>

<th>Actions</th>

</tr>

</thead>

<tbody id="assignmentTable">

</tbody>

</table>

</div>

</div>
<!-- Add Assignment Modal -->

<div class="modal fade" id="assignmentModal" tabindex="-1">

<div class="modal-dialog modal-lg">

<div class="modal-content">

<div class="modal-header">

<h5 class="modal-title">

New Assignment

</h5>

<button
type="button"
class="btn-close"
data-bs-dismiss="modal">

</button>

</div>

<div class="modal-body">

<form id="assignmentForm">

<input
type="hidden"
id="assignmentId">

<div class="row">

<div class="col-md-6 mb-3">

<label class="form-label">

Driver

</label>

<select
id="driverSelect"
class="form-select"
required>

<option value="">

Select Driver

</option>

</select>

</div>

<div class="col-md-6 mb-3">

<label class="form-label">

Vehicle

</label>

<select
id="vehicleSelect"
class="form-select"
required>

<option value="">

Select Vehicle

</option>

</select>

</div>

<div class="col-md-6 mb-3">

<label class="form-label">

Assignment Date

</label>

<input
type="date"
id="assignmentDate"
class="form-control"
required>

</div>

<div class="col-md-6 mb-3">

<label class="form-label">

Return Date

</label>

<input
type="date"
id="returnDate"
class="form-control">

</div>

<div class="col-md-6 mb-3">

<label class="form-label">

Status

</label>

<select
id="assignmentStatus"
class="form-select">

<option value="Active">

Active

</option>

<option value="Completed">

Completed

</option>

</select>

</div>

<div class="col-md-6 mb-3">

<label class="form-label">

Remarks

</label>

<input
type="text"
id="remarks"
class="form-control"
placeholder="Optional">

</div>

</div>

<div class="text-end">

<button
type="button"
class="btn btn-secondary"
data-bs-dismiss="modal">

Cancel

</button>

<button
type="submit"
class="btn btn-success">

Save Assignment

</button>

</div>

</form>

</div>

</div>

</div>

</div>

</div>

</main>

</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/js/bootstrap.bundle.min.js"></script>

<script src="js/activityLogger.js"></script>
<script src="js/profile.js"></script>
<script src="js/authGuard.js"></script>
<script src="js/sidebar.js"></script>
<script src="js/assignments.js"></script>

</body>

</html>
