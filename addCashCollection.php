<?php
require_once __DIR__ . '/auth.php';
requirePost();

$data = getRequestBody();
$date = safeValue($data['date'] ?? '');
$vehicleId = intval($data['vehicle_id'] ?? 0);
$vehicle = safeValue($data['vehicle'] ?? '');
$driver = safeValue($data['driver'] ?? '');
$amount = floatval($data['amount'] ?? 0);
$remarks = safeValue($data['remarks'] ?? '');

if ($date === '' || $vehicleId <= 0 || $driver === '' || $amount <= 0) {
    errorResponse('Date, vehicle, driver and amount are required.');
}

$conn = getConnection();
$stmt = $conn->prepare('INSERT INTO cash_collections (date, vehicle_id, vehicle, driver, amount, remarks) VALUES (?, ?, ?, ?, ?, ?)');
$stmt->bind_param('sissds', $date, $vehicleId, $vehicle, $driver, $amount, $remarks);
$stmt->execute();

successResponse(['collection_id' => $stmt->insert_id], 'Cash collection added successfully');
