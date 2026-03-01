<?php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS')
    exit;

require_once 'db.php';

$action = $_GET['action'] ?? null;
$data = json_decode(file_get_contents("php://input"));

if ($action === 'submit') {
    $userId = null;
    $authHeader = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';

    if (!empty($authHeader)) {
        $tokenArray = json_decode(base64_decode(str_replace('Bearer ', '', $authHeader)), true);
        if ($tokenArray && isset($tokenArray['id'])) {
            $userId = $tokenArray['id'];
        }
    }

    if (empty($data->message)) {
        echo json_encode(['success' => false, 'message' => 'Lütfen bir mesaj yazın.']);
        exit;
    }

    $stmt = $pdo->prepare('INSERT INTO support_tickets (user_id, message) VALUES (?, ?)');
    if ($stmt->execute([$userId, $data->message])) {
        echo json_encode(['success' => true, 'message' => 'Talebiniz alındı. En kısa sürede geri dönüş yapacağız.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Hata oluştu.']);
    }
}
