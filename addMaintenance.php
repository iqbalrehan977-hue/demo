<?php
require_once __DIR__ . '/auth.php';
requirePost();

$data = getRequestBody();
$vehicleId = intval($data['vehicle_id'] ?? 0);
$vehicle = safeValue($data['vehicle'] ?? '');
$type = safeValue($data['type'] ?? '');
$date = safeValue($data['date'] ?? '');
$cost = floatval($data['cost'] ?? 0);
$status = safeValue($data['status'] ?? 'Pending');
$description = safeValue($data['description'] ?? '');

if ($vehicleId <= 0 || $type === '' || $date === '') {
    errorResponse('Vehicle, maintenance type, and date are required.');
}

$conn = getConnection();
$stmt = $conn->prepare('INSERT INTO maintenance (vehicle_id, vehicle, type, date, cost, status, description) VALUES (?, ?, ?, ?, ?, ?, ?)');
$stmt->bind_param('isssdss', $vehicleId, $vehicle, $type, $date, $cost, $status, $description);
$stmt->execute();

successResponse(['maintenance_id' => $stmt->insert_id], 'Maintenance record added successfully');
