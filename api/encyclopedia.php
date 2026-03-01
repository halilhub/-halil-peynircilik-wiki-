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

if ($action === 'list') {
    $search = $_GET['q'] ?? '';
    $limit = isset($_GET['limit']) ? (int) $_GET['limit'] : 100;

    if ($search) {
        // Arama işlemi
        $stmt = $pdo->prepare("SELECT id, name, short_desc, image_url, milk_type, region FROM cheeses WHERE name LIKE ? OR region LIKE ? ORDER BY name ASC LIMIT ?");
        $stmt->bindValue(1, "%$search%", PDO::PARAM_STR);
        $stmt->bindValue(2, "%$search%", PDO::PARAM_STR);
        $stmt->bindValue(3, $limit, PDO::PARAM_INT);
        $stmt->execute();
    } else {
        // Tüm liste
        $stmt = $pdo->prepare("SELECT id, name, short_desc, image_url, milk_type, region FROM cheeses ORDER BY name ASC LIMIT ?");
        $stmt->bindValue(1, $limit, PDO::PARAM_INT);
        $stmt->execute();
    }

    $cheeses = $stmt->fetchAll();
    echo json_encode(['success' => true, 'data' => $cheeses]);
} elseif ($action === 'detail') {
    $id = $_GET['id'] ?? 0;
    $stmt = $pdo->prepare("SELECT c.*, u.username as added_by, u.profile_pic as added_by_pic FROM cheeses c LEFT JOIN users u ON c.added_by_user_id = u.id WHERE c.id = ?");
    $stmt->execute([$id]);
    $cheese = $stmt->fetch();

    if ($cheese) {
        echo json_encode(['success' => true, 'data' => $cheese]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Peynir bulunamadı.']);
    }
} elseif ($action === 'add') {
    $authHeader = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
    if (empty($authHeader)) {
        echo json_encode(['success' => false, 'message' => 'Lütfen önce giriş yapın.']);
        exit;
    }

    $tokenArray = json_decode(base64_decode(str_replace('Bearer ', '', $authHeader)), true);
    if (!$tokenArray) {
        echo json_encode(['success' => false, 'message' => 'Yetkisiz erişim.']);
        exit;
    }

    // Determine if we are receiving JSON or Form Data safely
    $name = (is_object($data) && isset($data->name)) ? $data->name : ($_POST['name'] ?? null);
    $short_desc = (is_object($data) && isset($data->short_desc)) ? $data->short_desc : ($_POST['short_desc'] ?? null);
    $history = (is_object($data) && isset($data->history)) ? $data->history : ($_POST['history'] ?? null);
    $milk_type = (is_object($data) && isset($data->milk_type)) ? $data->milk_type : ($_POST['milk_type'] ?? null);
    $region = (is_object($data) && isset($data->region)) ? $data->region : ($_POST['region'] ?? null);
    $tasting_notes = (is_object($data) && isset($data->tasting_notes)) ? $data->tasting_notes : ($_POST['tasting_notes'] ?? null);
    $pair_with = (is_object($data) && isset($data->pair_with)) ? $data->pair_with : ($_POST['pair_with'] ?? null);
    $image_url = (is_object($data) && isset($data->image_url)) ? $data->image_url : ($_POST['image_url'] ?? null);

    $debugLog = "--- NEW ADD ATTEMPT ---\nPOST: " . print_r($_POST, true) . "\nFILES: " . print_r($_FILES, true);
    file_put_contents('../images/debug_upload.txt', $debugLog, FILE_APPEND);

    if (empty($name) || empty($short_desc)) {
        file_put_contents('../images/debug_upload.txt', "\nName or short desc missing", FILE_APPEND);
        echo json_encode(['success' => false, 'message' => 'Peynir adı ve kısa açıklama zorunludur.']);
        exit;
    }

    // Handle File Upload
    if (isset($_FILES['image_file']) && $_FILES['image_file']['error'] === UPLOAD_ERR_OK) {
        $uploadDir = '../images/cheeses/';
        // Ensure directory exists
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0777, true);
        }

        $fileTmpPath = $_FILES['image_file']['tmp_name'];
        $fileName = $_FILES['image_file']['name'];
        $fileNameCmps = explode(".", $fileName);
        $fileExtension = strtolower(end($fileNameCmps));

        // Sanitize file name
        $newFileName = md5(time() . $fileName) . '.' . $fileExtension;
        $dest_path = $uploadDir . $newFileName;

        if (move_uploaded_file($fileTmpPath, $dest_path)) {
            $image_url = '/images/cheeses/' . $newFileName;
            file_put_contents('../images/debug_upload.txt', "\nFile moved successfully to $dest_path", FILE_APPEND);
        } else {
            file_put_contents('../images/debug_upload.txt', "\nFailed to move file to $dest_path", FILE_APPEND);
            echo json_encode(['success' => false, 'message' => 'Dosya taşınırken bir hata oluştu.']);
            exit;
        }
    } else if (isset($_FILES['image_file'])) {
        file_put_contents('../images/debug_upload.txt', "\nFile error code: " . $_FILES['image_file']['error'], FILE_APPEND);
    }

    if (empty($image_url)) {
        file_put_contents('../images/debug_upload.txt', "\nImage URL is empty", FILE_APPEND);
        echo json_encode(['success' => false, 'message' => 'Lütfen bir görsel ekleyin (URL veya Dosya).']);
        exit;
    }

    $stmt = $pdo->prepare('INSERT INTO cheeses (added_by_user_id, name, short_desc, history, milk_type, region, tasting_notes, pair_with, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
    if (
        $stmt->execute([
            $tokenArray['id'],
            $name,
            $short_desc,
            $history,
            $milk_type,
            $region,
            $tasting_notes,
            $pair_with,
            $image_url
        ])
    ) {
        echo json_encode(['success' => true, 'message' => 'Ansiklopediye katkınız için teşekkürler! Peynir başarıyla eklendi.']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Peynir eklenirken bir hata oluştu.']);
    }
}
