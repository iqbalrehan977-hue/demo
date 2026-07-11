<?php
require_once __DIR__ . '/config.php';
requirePost();

$data = getRequestBody();
$id = (int) ($data['id'] ?? 0);
$name = safeValue($data['name'] ?? '');
$username = safeValue($data['username'] ?? '');
$email = safeValue($data['email'] ?? '');
$phone = safeValue($data['phone'] ?? '');
$role = safeValue($data['role'] ?? '');
$status = safeValue($data['status'] ?? 'Active');
$password = $data['password'] ?? null;

if ($id <= 0 || $name === '' || $username === '' || $role === '') {
    errorResponse('Invalid user data.');
}

$conn = getConnection();
$checkStmt = $conn->prepare('SELECT id FROM users WHERE username = ? AND id != ? LIMIT 1');
$checkStmt->bind_param('si', $username, $id);
$checkStmt->execute();
$checkStmt->store_result();
if ($checkStmt->num_rows > 0) {
    errorResponse('Username already exists.');
}

if ($password !== null && $password !== '') {
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
    $stmt = $conn->prepare('UPDATE users SET name = ?, username = ?, password = ?, email = ?, phone = ?, role = ?, status = ? WHERE id = ?');
    $stmt->bind_param('sssssssi', $name, $username, $hashedPassword, $email, $phone, $role, $status, $id);
} else {
    $stmt = $conn->prepare('UPDATE users SET name = ?, username = ?, email = ?, phone = ?, role = ?, status = ? WHERE id = ?');
    $stmt->bind_param('ssssssi', $name, $username, $email, $phone, $role, $status, $id);
}
$stmt->execute();

successResponse([], 'User updated successfully');
