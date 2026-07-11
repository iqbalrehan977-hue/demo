<?php
require_once __DIR__ . '/auth.php';
requirePost();

$data = getRequestBody();
$id = intval($data['id'] ?? 0);

if ($id <= 0) {
    errorResponse('Invalid expense id.');
}

$conn = getConnection();
$stmt = $conn->prepare('DELETE FROM expenses WHERE id = ?');
$stmt->bind_param('i', $id);
$stmt->execute();

successResponse([], 'Expense deleted successfully');
