<?php
require_once __DIR__ . '/auth.php';
requirePost();

$data = getRequestBody();
$driver = safeValue($data['driver'] ?? '');
$vehicleId = intval($data['vehicle_id'] ?? 0);
$vehicle = safeValue($data['vehicle'] ?? '');
$plate = safeValue($data['plate'] ?? '');
$assignmentDate = safeValue($data['assignment_date'] ?? '');
$returnDate = safeValue($data['return_date'] ?? '');
$status = safeValue($data['status'] ?? 'Active');
$remarks = safeValue($data['remarks'] ?? '');

if ($driver === '' || $vehicleId <= 0 || $assignmentDate === '') {
    errorResponse('Driver, vehicle, and assignment date are required.');
}

$conn = getConnection();
$stmt = $conn->prepare('INSERT INTO assignments (driver, vehicle_id, vehicle, plate, assignment_date, return_date, status, remarks) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
$stmt->bind_param('sissssss', $driver, $vehicleId, $vehicle, $plate, $assignmentDate, $returnDate, $status, $remarks);
$stmt->execute();

if ($vehicleId > 0) {
    $vehicleStatus = $status === 'Active' ? 'Assigned' : 'Active';
    $updateVeh = $conn->prepare('UPDATE vehicles SET status = ? WHERE id = ?');
    $updateVeh->bind_param('si', $vehicleStatus, $vehicleId);
    $updateVeh->execute();
}

successResponse(['assignment_id' => $stmt->insert_id], 'Assignment saved successfully');
