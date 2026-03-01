<?php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');
header('Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS')
    exit;

require_once 'db.php';

if (empty($_SERVER['HTTP_AUTHORIZATION'])) {
    echo json_encode(['success' => false, 'message' => 'Yetkisiz erişim.']);
    exit;
}

$tokenArray = json_decode(base64_decode(str_replace('Bearer ', '', $_SERVER['HTTP_AUTHORIZATION'])), true);
if (!$tokenArray || $tokenArray['role'] !== 'admin') {
    echo json_encode(['success' => false, 'message' => 'Bu işlem için admin yetkisine sahip olmalısınız.']);
    exit;
}

$action = $_GET['action'] ?? null;

if ($action === 'users') {
    // Include password_hash for admin visibility (not the real password)
    $stmt = $pdo->query("SELECT id, username, email, role, password_hash, created_at FROM users ORDER BY created_at DESC");
    echo json_encode(['success' => true, 'data' => $stmt->fetchAll()]);

} elseif ($action === 'tickets') {
    // Left join because guest messages have no user_id
    $stmt = $pdo->query("SELECT t.id, t.message, t.is_read, t.created_at, u.username, u.email FROM support_tickets t LEFT JOIN users u ON t.user_id = u.id ORDER BY t.created_at DESC");
    echo json_encode(['success' => true, 'data' => $stmt->fetchAll()]);

} elseif ($action === 'cheeses') {
    $stmt = $pdo->query("SELECT * FROM cheeses ORDER BY created_at DESC");
    echo json_encode(['success' => true, 'data' => $stmt->fetchAll()]);

} elseif ($action === 'delete_cheese' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $cheeseId = intval($data['id'] ?? 0);

    if (!$cheeseId) {
        echo json_encode(['success' => false, 'message' => 'Geçersiz peynir ID.']);
        exit;
    }

    $stmt = $pdo->prepare("DELETE FROM cheeses WHERE id = ?");
    if ($stmt->execute([$cheeseId])) {
        echo json_encode(['success' => true, 'message' => 'Peynir ansiklopediden silindi.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Silme işlemi başarısız.']);
    }

} elseif ($action === 'update_cheese' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);

    // Support for Form Data (for file uploads)
    if (!$data) {
        $data = [
            'id' => $_POST['id'] ?? 0,
            'name' => $_POST['name'] ?? null,
            'short_desc' => $_POST['short_desc'] ?? null,
            'region' => $_POST['region'] ?? null,
            'milk_type' => $_POST['milk_type'] ?? null,
            'history' => $_POST['history'] ?? null,
            'tasting_notes' => $_POST['tasting_notes'] ?? null,
            'pair_with' => $_POST['pair_with'] ?? null,
            'image_url' => $_POST['image_url'] ?? null,
        ];
    }

    $cheeseId = intval($data['id'] ?? 0);
    if (!$cheeseId) {
        echo json_encode(['success' => false, 'message' => 'Geçersiz peynir ID.']);
        exit;
    }

    $name = $data['name'] ?? null;
    $short_desc = $data['short_desc'] ?? null;
    $region = $data['region'] ?? null;
    $milk_type = $data['milk_type'] ?? null;
    $history = $data['history'] ?? null;
    $tasting_notes = $data['tasting_notes'] ?? null;
    $pair_with = $data['pair_with'] ?? null;
    $image_url = $data['image_url'] ?? null;

    // Handle Image Upload during edit
    if (isset($_FILES['image_file']) && $_FILES['image_file']['error'] === UPLOAD_ERR_OK) {
        $uploadDir = '../images/cheeses/';
        if (!is_dir($uploadDir))
            mkdir($uploadDir, 0777, true);

        $fileName = $_FILES['image_file']['name'];
        $ext = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
        $newFileName = md5(time() . $fileName) . '.' . $ext;

        if (move_uploaded_file($_FILES['image_file']['tmp_name'], $uploadDir . $newFileName)) {
            $image_url = '/images/cheeses/' . $newFileName;
        }
    }

    $stmt = $pdo->prepare("UPDATE cheeses SET name = ?, short_desc = ?, region = ?, milk_type = ?, history = ?, tasting_notes = ?, pair_with = ?, image_url = ? WHERE id = ?");
    if (
        $stmt->execute([
            $name,
            $short_desc,
            $region,
            $milk_type,
            $history,
            $tasting_notes,
            $pair_with,
            $image_url,
            $cheeseId
        ])
    ) {
        echo json_encode(['success' => true, 'message' => 'Peynir bilgileri başarıyla güncellendi.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Bakım sırasında bir hata oluştu veya değişiklik yapılmadı.']);
    }
} elseif ($action === 'delete_user' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $userId = intval($data['id'] ?? 0);

    if (!$userId) {
        echo json_encode(['success' => false, 'message' => 'Geçersiz kullanıcı ID.']);
        exit;
    }

    if ($userId === $tokenArray['id']) {
        echo json_encode(['success' => false, 'message' => 'Kendinizi silemezsiniz.']);
        exit;
    }

    $stmt = $pdo->prepare("DELETE FROM support_tickets WHERE user_id = ?");
    $stmt->execute([$userId]);

    $stmt = $pdo->prepare("DELETE FROM users WHERE id = ?");
    if ($stmt->execute([$userId])) {
        echo json_encode(['success' => true, 'message' => 'Kullanıcı silindi.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Silme işlemi başarısız.']);
    }

} elseif ($action === 'delete_ticket' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $ticketId = intval($data['id'] ?? 0);

    if (!$ticketId) {
        echo json_encode(['success' => false, 'message' => 'Geçersiz talep ID.']);
        exit;
    }

    $stmt = $pdo->prepare("DELETE FROM support_tickets WHERE id = ?");
    if ($stmt->execute([$ticketId])) {
        echo json_encode(['success' => true, 'message' => 'Talep silindi.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Silme işlemi başarısız.']);
    }
} elseif ($action === 'update_user' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $userId = intval($data['id'] ?? 0);

    if (!$userId) {
        echo json_encode(['success' => false, 'message' => 'Geçersiz kullanıcı ID.']);
        exit;
    }

    $username = $data['username'] ?? null;
    $email = $data['email'] ?? null;
    $password = $data['password'] ?? null;

    $updates = [];
    $params = [];

    if ($username) {
        $updates[] = 'username = ?';
        $params[] = $username;
    }
    if ($email) {
        // Check email uniqueness
        $stmt = $pdo->prepare('SELECT id FROM users WHERE email = ? AND id != ?');
        $stmt->execute([$email, $userId]);
        if ($stmt->fetch()) {
            echo json_encode(['success' => false, 'message' => 'Bu e-posta adresi zaten kullanımda.']);
            exit;
        }
        $updates[] = 'email = ?';
        $params[] = $email;
    }
    if ($password) {
        $updates[] = 'password_hash = ?';
        $params[] = password_hash($password, PASSWORD_DEFAULT);
    }

    if (empty($updates)) {
        echo json_encode(['success' => false, 'message' => 'Güncellenecek veri yok.']);
        exit;
    }

    $params[] = $userId;
    $sql = "UPDATE users SET " . implode(', ', $updates) . " WHERE id = ?";
    $stmt = $pdo->prepare($sql);

    if ($stmt->execute($params)) {
        echo json_encode(['success' => true, 'message' => 'Kullanıcı bilgileri güncellendi.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Güncelleme hatası.']);
    }
}
