<?php
require_once __DIR__ . '/auth.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $conn = getConnection();
    $stmt = $conn->prepare('SELECT id, type, user, message, date FROM activity_logs ORDER BY id DESC');
    $stmt->execute();
    $result = $stmt->get_result();
    $logs = [];
    while ($row = $result->fetch_assoc()) {
        $logs[] = $row;
    }
    successResponse(['logs' => $logs]);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = getRequestBody();
    $type = safeValue($data['type'] ?? '');
    $message = safeValue($data['message'] ?? '');
    $user = safeValue($data['user'] ?? ($_SESSION['name'] ?? 'System'));

    if ($type === '' || $message === '') {
        errorResponse('Activity type and message are required.');
    }

    $conn = getConnection();
    $stmt = $conn->prepare('INSERT INTO activity_logs (type, user, message, date) VALUES (?, ?, ?, ?)');
    $date = date('Y-m-d H:i:s');
    $stmt->bind_param('ssss', $type, $user, $message, $date);
    $stmt->execute();

    successResponse(['activity_id' => $stmt->insert_id], 'Activity logged successfully');
}

if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    $conn = getConnection();
    $stmt = $conn->prepare('DELETE FROM activity_logs');
    $stmt->execute();
    successResponse([], 'Activity logs cleared successfully');
}

errorResponse('Invalid request method', 405);
