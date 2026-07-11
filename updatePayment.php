<?php
require_once __DIR__ . '/auth.php';
requirePost();

$data = getRequestBody();
$id = intval($data['id'] ?? 0);
$date = safeValue($data['date'] ?? '');
$vehicleId = intval($data['vehicle_id'] ?? 0);
$vehicle = safeValue($data['vehicle'] ?? '');
$amount = floatval($data['amount'] ?? 0);
$status = safeValue($data['status'] ?? 'Paid');
$remarks = safeValue($data['remarks'] ?? '');

if ($id <= 0 || $date === '' || $vehicleId <= 0 || $amount <= 0) {
    errorResponse('Invalid payment data.');
}

$conn = getConnection();
$stmt = $conn->prepare('UPDATE payments SET date = ?, vehicle_id = ?, vehicle = ?, amount = ?, status = ?, remarks = ? WHERE id = ?');
$stmt->bind_param('sisdssi', $date, $vehicleId, $vehicle, $amount, $status, $remarks, $id);
$stmt->execute();

successResponse([], 'Payment updated successfully');
