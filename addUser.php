<?php
require_once __DIR__ . '/config.php';
requirePost();

$data = getRequestBody();
$name = safeValue($data['name'] ?? '');
$username = safeValue($data['username'] ?? '');
$email = safeValue($data['email'] ?? '');
$phone = safeValue($data['phone'] ?? '');
$role = safeValue($data['role'] ?? '');
$status = safeValue($data['status'] ?? 'Active');
$password = $data['password'] ?? '';

if ($name === '' || $username === '' || $role === '' || $password === '') {
    errorResponse('Name, username, role and password are required.');
}

$conn = getConnection();
$checkStmt = $conn->prepare('SELECT id FROM users WHERE username = ? LIMIT 1');
$checkStmt->bind_param('s', $username);
$checkStmt->execute();
$checkStmt->store_result();
if ($checkStmt->num_rows > 0) {
    errorResponse('Username already exists.');
}

$hashedPassword = password_hash($password, PASSWORD_DEFAULT);
$stmt = $conn->prepare('INSERT INTO users (name, username, password, email, phone, role, status) VALUES (?, ?, ?, ?, ?, ?, ?)');
$stmt->bind_param('sssssss', $name, $username, $hashedPassword, $email, $phone, $role, $status);
$stmt->execute();

successResponse(['user_id' => $stmt->insert_id], 'User added successfully');
