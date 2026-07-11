<?php
require_once __DIR__ . '/auth.php';
requirePost();

$data = getRequestBody();
$name = safeValue($data['name'] ?? '');
$phone = safeValue($data['phone'] ?? '');
$cnic = safeValue($data['cnic'] ?? '');
$license = safeValue($data['license'] ?? '');
$vehicle = safeValue($data['vehicle'] ?? '');
$status = safeValue($data['status'] ?? 'Active');

if ($name === '' || $phone === '' || $cnic === '' || $license === '' || $vehicle === '') {
    errorResponse('All driver fields are required.');
}

$conn = getConnection();
$stmt = $conn->prepare('INSERT INTO drivers (name, phone, cnic, license, vehicle, status) VALUES (?, ?, ?, ?, ?, ?)');
$stmt->bind_param('ssssss', $name, $phone, $cnic, $license, $vehicle, $status);
$stmt->execute();

successResponse(['driver_id' => $stmt->insert_id], 'Driver added successfully');
