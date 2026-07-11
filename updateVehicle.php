<?php
require_once __DIR__ . '/auth.php';
requirePost();

$data = getRequestBody();
$id = intval($data['id'] ?? 0);
$name = safeValue($data['name'] ?? '');
$number = safeValue($data['number'] ?? '');
$model = safeValue($data['model'] ?? '');
$year = intval($data['year'] ?? 0);
$driver = safeValue($data['driver'] ?? '');
$status = safeValue($data['status'] ?? 'Active');
$vendorId = intval($data['vendor_id'] ?? 0);

if ($id <= 0 || $name === '' || $number === '') {
    errorResponse('Invalid vehicle data.');
}

if ($vendorId <= 0) {
    errorResponse('Vehicle owner is required.');
}

$conn = getConnection();
$stmt = $conn->prepare('UPDATE vehicles SET name = ?, number = ?, model = ?, year = ?, driver = ?, status = ?, vendor_id = ? WHERE id = ?');
$stmt->bind_param('sssisisi', $name, $number, $model, $year, $driver, $status, $vendorId, $id);
$stmt->execute();

successResponse([], 'Vehicle updated successfully');
