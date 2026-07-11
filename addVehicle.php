<?php
require_once __DIR__ . '/auth.php';
requirePost();

$data = getRequestBody();
$name = safeValue($data['name'] ?? '');
$number = safeValue($data['number'] ?? '');
$model = safeValue($data['model'] ?? '');
$year = intval($data['year'] ?? 0);
$driver = safeValue($data['driver'] ?? '');
$status = safeValue($data['status'] ?? 'Active');
$vendorId = intval($data['vendor_id'] ?? 0);

if ($name === '' || $number === '') {
    errorResponse('Vehicle name and plate number are required.');
}

if ($vendorId <= 0) {
    errorResponse('Vehicle owner is required.');
}

$conn = getConnection();
$stmt = $conn->prepare('INSERT INTO vehicles (name, number, model, year, driver, status, vendor_id) VALUES (?, ?, ?, ?, ?, ?, ?)');
$stmt->bind_param('sssissi', $name, $number, $model, $year, $driver, $status, $vendorId);
$stmt->execute();

successResponse(['vehicle_id' => $stmt->insert_id], 'Vehicle added successfully');
