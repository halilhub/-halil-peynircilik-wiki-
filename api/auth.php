<?php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS')
    exit;

require_once 'db.php';

session_start();

$data = json_decode(file_get_contents("php://input"));
$action = $_GET['action'] ?? null;

if ($action === 'register') {
    if (empty($data->username) || empty($data->email) || empty($data->password)) {
        echo json_encode(['success' => false, 'message' => 'Lütfen tüm alanları doldurun.']);
        exit;
    }

    $stmt = $pdo->prepare('SELECT id FROM users WHERE email = ? OR username = ?');
    $stmt->execute([$data->email, $data->username]);
    if ($stmt->fetch()) {
        echo json_encode(['success' => false, 'message' => 'Bu kullanıcı adı veya e-posta zaten kullanımda.']);
        exit;
    }

    $hash = password_hash($data->password, PASSWORD_DEFAULT);
    $stmt = $pdo->prepare('INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)');
    if ($stmt->execute([$data->username, $data->email, $hash])) {
        echo json_encode(['success' => true, 'message' => 'Kayıt başarılı. Giriş yapabilirsiniz.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Kayıt sırasında bir hata oluştu.']);
    }
} elseif ($action === 'login') {
    if (empty($data->email) || empty($data->password)) {
        echo json_encode(['success' => false, 'message' => 'E-posta veya şifre boş.']);
        exit;
    }

    $stmt = $pdo->prepare('SELECT * FROM users WHERE email = ?');
    $stmt->execute([$data->email]);
    $user = $stmt->fetch();

    if ($user && password_verify($data->password, $user['password_hash'])) {
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['role'] = $user['role'];

        // Simüle edilmiş bir token dönüyoruz (basit olması için)
        $token = base64_encode(json_encode(['id' => $user['id'], 'role' => $user['role'], 'username' => $user['username']]));

        echo json_encode([
            'success' => true,
            'token' => $token,
            'user' => [
                'id' => $user['id'],
                'username' => $user['username'],
                'email' => $user['email'],
                'role' => $user['role'],
                'profile_pic' => $user['profile_pic']
            ]
        ]);
    } else {
        echo json_encode(['success' => false, 'message' => 'E-posta veya şifre hatalı.']);
    }
} elseif ($action === 'me') {
    // Profil getirme ve auth kontrolü için
    if (empty($_SERVER['HTTP_AUTHORIZATION'])) {
        echo json_encode(['success' => false]);
        exit;
    }

    $tokenArray = json_decode(base64_decode(str_replace('Bearer ', '', $_SERVER['HTTP_AUTHORIZATION'])), true);
    if (!$tokenArray || empty($tokenArray['id'])) {
        echo json_encode(['success' => false]);
        exit;
    }

    $stmt = $pdo->prepare('SELECT id, username, email, role, profile_pic, created_at FROM users WHERE id = ?');
    $stmt->execute([$tokenArray['id']]);
    $user = $stmt->fetch();

    if ($user) {
        echo json_encode(['success' => true, 'user' => $user]);
    } else {
        echo json_encode(['success' => false]);
    }
} elseif ($action === 'update_profile') {
    if (empty($_SERVER['HTTP_AUTHORIZATION'])) {
        echo json_encode(['success' => false, 'message' => 'Yetkisiz erişim.']);
        exit;
    }

    $tokenArray = json_decode(base64_decode(str_replace('Bearer ', '', $_SERVER['HTTP_AUTHORIZATION'])), true);
    $userId = $tokenArray['id'];

    // Support for both JSON and Form Data
    $username = $_POST['username'] ?? ((is_object($data) && isset($data->username)) ? $data->username : null);

    if (empty($username)) {
        echo json_encode(['success' => false, 'message' => 'Kullanıcı adı boş olamaz.']);
        exit;
    }

    $profilePic = null;
    if (isset($_FILES['profile_pic']) && $_FILES['profile_pic']['error'] === UPLOAD_ERR_OK) {
        $uploadDir = '../images/profiles/';
        if (!is_dir($uploadDir))
            mkdir($uploadDir, 0777, true);

        $fileName = $_FILES['profile_pic']['name'];
        $ext = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
        $newFileName = 'user_' . $userId . '_' . time() . '.' . $ext;

        if (move_uploaded_file($_FILES['profile_pic']['tmp_name'], $uploadDir . $newFileName)) {
            $profilePic = '/images/profiles/' . $newFileName;
        }
    }

    if ($profilePic) {
        $stmt = $pdo->prepare('UPDATE users SET username = ?, profile_pic = ? WHERE id = ?');
        $success = $stmt->execute([$username, $profilePic, $userId]);
    } else {
        $stmt = $pdo->prepare('UPDATE users SET username = ? WHERE id = ?');
        $success = $stmt->execute([$username, $userId]);
    }

    if ($success) {
        echo json_encode([
            'success' => true,
            'message' => 'Profil güncellendi.',
            'user' => [
                'username' => $username,
                'profile_pic' => $profilePic
            ]
        ]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Güncelleme hatası.']);
    }
} elseif ($action === 'update_account') {
    if (empty($_SERVER['HTTP_AUTHORIZATION'])) {
        echo json_encode(['success' => false, 'message' => 'Yetkisiz erişim.']);
        exit;
    }

    $tokenArray = json_decode(base64_decode(str_replace('Bearer ', '', $_SERVER['HTTP_AUTHORIZATION'])), true);
    $userId = $tokenArray['id'];

    if (empty($data->current_password)) {
        echo json_encode(['success' => false, 'message' => 'Mevcut şifrenizi girmelisiniz.']);
        exit;
    }

    // Verify current password
    $stmt = $pdo->prepare('SELECT password_hash FROM users WHERE id = ?');
    $stmt->execute([$userId]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($data->current_password, $user['password_hash'])) {
        echo json_encode(['success' => false, 'message' => 'Mevcut şifre hatalı.']);
        exit;
    }

    $updates = [];
    $params = [];

    if (!empty($data->new_email)) {
        // Check if email taken
        $stmt = $pdo->prepare('SELECT id FROM users WHERE email = ? AND id != ?');
        $stmt->execute([$data->new_email, $userId]);
        if ($stmt->fetch()) {
            echo json_encode(['success' => false, 'message' => 'Bu e-posta adresi zaten kullanımda.']);
            exit;
        }
        $updates[] = 'email = ?';
        $params[] = $data->new_email;
    }

    if (!empty($data->new_password)) {
        $updates[] = 'password_hash = ?';
        $params[] = password_hash($data->new_password, PASSWORD_DEFAULT);
    }

    if (empty($updates)) {
        echo json_encode(['success' => false, 'message' => 'Değiştirilecek bir bilgi girilmedi.']);
        exit;
    }

    $params[] = $userId;
    $sql = 'UPDATE users SET ' . implode(', ', $updates) . ' WHERE id = ?';
    $stmt = $pdo->prepare($sql);

    if ($stmt->execute($params)) {
        echo json_encode(['success' => true, 'message' => 'Hesap bilgileriniz güncellendi.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Güncelleme sırasında bir hata oluştu.']);
    }
}
