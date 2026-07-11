<?php
require_once __DIR__ . '/auth.php';
requirePost();

$data = getRequestBody();
$id = intval($data['id'] ?? 0);

if ($id <= 0) {
    errorResponse('Invalid assignment id.');
}

$conn = getConnection();
$stmt = $conn->prepare('DELETE FROM assignments WHERE id = ?');
$stmt->bind_param('i', $id);
$stmt->execute();

successResponse([], 'Assignment deleted successfully');
