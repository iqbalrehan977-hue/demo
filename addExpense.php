<?php
require_once __DIR__ . '/auth.php';
requirePost();

$data = getRequestBody();
$date = safeValue($data['date'] ?? '');
$category = safeValue($data['category'] ?? '');
$amount = floatval($data['amount'] ?? 0);
$vehicle = safeValue($data['vehicle'] ?? '');
$description = safeValue($data['description'] ?? '');

if ($date === '' || $category === '' || $amount <= 0 || $vehicle === '') {
    errorResponse('Date, category, amount and vehicle are required.');
}

$conn = getConnection();
$stmt = $conn->prepare('INSERT INTO expenses (date, category, amount, vehicle, description) VALUES (?, ?, ?, ?, ?)');
$stmt->bind_param('ssiss', $date, $category, $amount, $vehicle, $description);
$stmt->execute();

successResponse(['expense_id' => $stmt->insert_id], 'Expense added successfully');
