<?php
header('Content-Type: application/json');

// 1. Check PHP Version
$info = [
    'php_version' => phpversion(),
    'server_software' => $_SERVER['SERVER_SOFTWARE'] ?? 'Unknown',
];

// 2. Check Database Connection
require_once 'db.php';
try {
    $stmt = $pdo->query("SELECT COUNT(*) as count FROM users");
    $result = $stmt->fetch();
    $info['database'] = [
        'status' => 'success',
        'message' => 'Connected successfully',
        'user_count' => $result['count']
    ];
} catch (\Exception $e) {
    $info['database'] = [
        'status' => 'error',
        'message' => $e->getMessage()
    ];
}

// 3. Check Headers (Important for Auth)
$info['headers'] = getallheaders();

// 4. Try to fetch a cheese to see if table exists and works
try {
    $stmt = $pdo->query("SELECT id, name FROM cheeses LIMIT 1");
    $cheese = $stmt->fetch();
    $info['cheeses_table'] = [
        'status' => 'success',
        'sample' => $cheese
    ];
} catch (\Exception $e) {
    $info['cheeses_table'] = [
        'status' => 'error',
        'message' => $e->getMessage()
    ];
}

echo json_encode($info, JSON_PRETTY_PRINT);
