<?php
require_once __DIR__ . '/auth.php';
requirePost();

$data = getRequestBody();
$id = intval($data['id'] ?? 0);

if ($id <= 0) {
    errorResponse('Invalid driver id.');
}

$conn = getConnection();
$stmt = $conn->prepare('DELETE FROM drivers WHERE id = ?');
$stmt->bind_param('i', $id);
$stmt->execute();

successResponse([], 'Driver deleted successfully');
