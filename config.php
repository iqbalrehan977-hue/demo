<?php
// Database connection helper for Green Autos
function getConnection() {
    static $conn = null;

    if ($conn === null) {
        $conn = new mysqli('localhost', 'root', '', 'green_autos');

        if ($conn->connect_error) {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => 'Database connection failed: ' . $conn->connect_error,
            ]);
            exit;
        }

        $conn->set_charset('utf8mb4');
    }

    return $conn;
}

function getRequestBody() {
    $input = file_get_contents('php://input');
    $data = json_decode($input, true);

    if (is_array($data)) {
        return $data;
    }

    return $_POST;
}

function safeValue($value) {
    if (is_null($value)) {
        return null;
    }

    if (is_string($value)) {
        return trim($value);
    }

    return $value;
}

function jsonResponse($payload, $statusCode = 200) {
    http_response_code($statusCode);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($payload);
    exit;
}

function successResponse($data = [], $message = 'Success') {
    jsonResponse(array_merge(['success' => true, 'message' => $message], $data));
}

function errorResponse($message = 'Error', $statusCode = 400) {
    jsonResponse(['success' => false, 'message' => $message], $statusCode);
}

function requirePost() {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        errorResponse('Invalid request method', 405);
    }
}
