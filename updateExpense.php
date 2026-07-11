<?php
require_once __DIR__ . '/auth.php';
requirePost();

$data = getRequestBody();
$id = intval($data['id'] ?? 0);
$date = safeValue($data['date'] ?? '');
$category = safeValue($data['category'] ?? '');
$amount = floatval($data['amount'] ?? 0);
$vehicle = safeValue($data['vehicle'] ?? '');
$description = safeValue($data['description'] ?? '');

if ($id <= 0 || $date === '' || $category === '' || $amount <= 0 || $vehicle === '') {
    errorResponse('Invalid expense data.');
}

$conn = getConnection();
$stmt = $conn->prepare('UPDATE expenses SET date = ?, category = ?, amount = ?, vehicle = ?, description = ? WHERE id = ?');
$stmt->bind_param('sdsssi', $date, $category, $amount, $vehicle, $description, $id);
$stmt->execute();

successResponse([], 'Expense updated successfully');
