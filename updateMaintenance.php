<?php
require_once __DIR__ . '/auth.php';
requirePost();

$data = getRequestBody();
$id = intval($data['id'] ?? 0);
$vehicleId = intval($data['vehicle_id'] ?? 0);
$vehicle = safeValue($data['vehicle'] ?? '');
$type = safeValue($data['type'] ?? '');
$date = safeValue($data['date'] ?? '');
$cost = floatval($data['cost'] ?? 0);
$status = safeValue($data['status'] ?? 'Pending');
$description = safeValue($data['description'] ?? '');

if ($id <= 0 || $vehicleId <= 0 || $type === '' || $date === '') {
    errorResponse('Invalid maintenance data.');
}

$conn = getConnection();
$stmt = $conn->prepare('UPDATE maintenance SET vehicle_id = ?, vehicle = ?, type = ?, date = ?, cost = ?, status = ?, description = ? WHERE id = ?');
$stmt->bind_param('isssdssi', $vehicleId, $vehicle, $type, $date, $cost, $status, $description, $id);
$stmt->execute();

successResponse([], 'Maintenance record updated successfully');
