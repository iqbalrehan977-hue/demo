<?php
require_once __DIR__ . '/auth.php';
requirePost();

$data = getRequestBody();
$date = safeValue($data['date'] ?? '');
$vehicleId = intval($data['vehicle_id'] ?? 0);
$vehicle = safeValue($data['vehicle'] ?? '');
$amount = floatval($data['amount'] ?? 0);
$status = safeValue($data['status'] ?? 'Paid');
$remarks = safeValue($data['remarks'] ?? '');

if ($date === '' || $vehicleId <= 0 || $amount <= 0) {
    errorResponse('Date, vehicle and amount are required.');
}

$conn = getConnection();
$stmt = $conn->prepare('INSERT INTO payments (date, vehicle_id, vehicle, amount, status, remarks) VALUES (?, ?, ?, ?, ?, ?)');
$stmt->bind_param('sisdss', $date, $vehicleId, $vehicle, $amount, $status, $remarks);
$stmt->execute();

successResponse(['payment_id' => $stmt->insert_id], 'Payment record added successfully');
