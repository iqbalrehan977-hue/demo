<?php
require_once __DIR__ . '/config.php';

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

function requireLogin() {
    if (empty($_SESSION['user_id'])) {
        header('Location: ../admin/index.php');
        exit;
    }
}

function requireRole($role) {
    requireLogin();
    if (empty($_SESSION['role']) || $_SESSION['role'] !== $role) {
        header('Location: ../admin/index.php');
        exit;
    }
}

function requireRoles(array $roles) {
    requireLogin();
    if (empty($_SESSION['role']) || !in_array($_SESSION['role'], $roles, true)) {
        header('Location: ../admin/index.php');
        exit;
    }
}

function apiRequireLogin() {
    if (empty($_SESSION['user_id'])) {
        http_response_code(401);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['success' => false, 'message' => 'Unauthorized']);
        exit;
    }
}

function apiRequireRole($role) {
    apiRequireLogin();
    if (empty($_SESSION['role']) || $_SESSION['role'] !== $role) {
        http_response_code(403);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['success' => false, 'message' => 'Forbidden']);
        exit;
    }
}

function getSessionUser() {
    if (empty($_SESSION['user_id'])) {
        return null;
    }

    return [
        'id' => $_SESSION['user_id'],
        'username' => $_SESSION['username'] ?? '',
        'name' => $_SESSION['name'] ?? '',
        'role' => $_SESSION['role'] ?? '',
        'email' => $_SESSION['email'] ?? '',
        'phone' => $_SESSION['phone'] ?? '',
    ];
}

function sessionJson() {
    header('Content-Type: application/json; charset=utf-8');
    if (empty($_SESSION['user_id'])) {
        echo json_encode(['success' => false, 'message' => 'Not logged in']);
        exit;
    }

    echo json_encode(['success' => true, 'user' => getSessionUser()]);
    exit;
}
