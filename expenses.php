<!DOCTYPE html>
<html lang="en">

<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>Expenses | Green Autos</title>

<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/css/bootstrap.min.css" rel="stylesheet">

<link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css" rel="stylesheet">

<link rel="stylesheet" href="../css/style.css">
<link rel="stylesheet" href="../css/sidebar.css">
<link rel="stylesheet" href="../css/dashboard.css">

</head>

<body>

<!-- Sidebar -->

<div id="sidebar"></div>

<!-- Main Content -->

<div class="main-content">

<nav class="navbar bg-white shadow-sm mb-4">

<div class="container-fluid">

<h4>

<i class="bi bi-cash-stack text-success"></i>

Expenses Management

</h4>

<button

class="btn btn-success"

data-bs-toggle="modal"

data-bs-target="#expenseModal">

<i class="bi bi-plus-circle"></i>

Add Expense

</button>

</div>

</nav>

<!-- Search -->

<div class="card shadow-sm mb-4">

<div class="card-body">

<input

type="text"

id="searchExpense"

class="form-control"

placeholder="Search Expense">

</div>

</div>

<!-- Expense Table -->

<div class="card shadow-sm">

<div class="card-header">

<h5>Expense Records</h5>

</div>

<div class="card-body table-responsive">

<table class="table table-hover">

<thead>

<tr>

<th>#</th>

<th>Date</th>

<th>Category</th>

<th>Description</th>

<th>Amount</th>

<th>Action</th>

</tr>

</thead>

<tbody id="expenseTable">

</tbody>

</table>

</div>

</div>
<!-- ==========================================
     ADD EXPENSE MODAL
========================================== -->

<div class="modal fade" id="expenseModal">

<div class="modal-dialog modal-lg">

<div class="modal-content">

<div class="modal-header bg-success text-white">

<h5 class="modal-title">

<i class="bi bi-cash-stack"></i>

Add Expense

</h5>

<button
type="button"
class="btn-close"
data-bs-dismiss="modal">
</button>

</div>

<div class="modal-body">

<form id="expenseForm">

<div class="row">

<div class="col-md-6 mb-3">

<label class="form-label">

Expense Date

</label>

<input
type="date"
id="expenseDate"
class="form-control"
required>

</div>

<div class="col-md-6 mb-3">

<label class="form-label">

Category

</label>

<select
id="expenseCategory"
class="form-select"
required>

<option value="">
Select Category
</option>

<option>Fuel</option>

<option>Maintenance</option>

<option>Salary</option>

<option>Office</option>

<option>Insurance</option>

<option>Tax</option>

<option>Other</option>

</select>

</div>

<div class="col-md-6 mb-3">

<label class="form-label">

Amount (PKR)

</label>

<input
type="number"
id="expenseAmount"
class="form-control"
placeholder="Enter Amount"
required>

</div>

<div class="col-md-6 mb-3">

<label class="form-label">

Vehicle

</label>

<select
id="expenseVehicle"
class="form-select">

<option value="">
Select Vehicle
</option>

</select>

</div>

<div class="col-12 mb-3">

<label class="form-label">

Description

</label>

<textarea
id="expenseDescription"
class="form-control"
rows="3"
placeholder="Expense Details"></textarea>

</div>

</div>

</form>

</div>

<div class="modal-footer">

<button
class="btn btn-secondary"
data-bs-dismiss="modal">

Close

</button>

<button
class="btn btn-success"
onclick="saveExpense()">

Save Expense

</button>

</div>

</div>

</div>

</div>
<!-- ==========================================
     JAVASCRIPT FILES
========================================== -->

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.7/dist/js/bootstrap.bundle.min.js"></script>

<!-- Sidebar -->
<script src="../js/adminSidebar.js"></script>

<!-- Expenses -->
<script src="../js/expenses.js"></script>

</body>

</html>