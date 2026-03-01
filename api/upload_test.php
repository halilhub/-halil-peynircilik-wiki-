<?php
// Geçici test scripti - Resim yükleme testi (Auth bypass)
header('Content-Type: text/html; charset=utf-8');

// Direkt dosya yükleme testi
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_FILES['test_file'])) {
    $uploadDir = __DIR__ . '/../images/cheeses/';
    $file = $_FILES['test_file'];

    echo "<h2>Gelen Dosya Bilgisi:</h2>";
    echo "<pre>" . print_r($file, true) . "</pre>";

    if ($file['error'] !== UPLOAD_ERR_OK) {
        echo "<p style='color:red'>Hata kodu: " . $file['error'] . "</p>";
        exit;
    }

    $ext = pathinfo($file['name'], PATHINFO_EXTENSION);
    $newName = 'test_' . time() . '.' . $ext;
    $dest = $uploadDir . $newName;

    if (move_uploaded_file($file['tmp_name'], $dest)) {
        echo "<p style='color:green'>✅ BAŞARILI! Dosya yüklendi: /images/cheeses/$newName</p>";
        echo "<img src='/images/cheeses/$newName' style='max-width:200px; border:2px solid green'>";
    } else {
        echo "<p style='color:red'>❌ move_uploaded_file BAŞARISIZ! Klasör: $uploadDir | Yazılabilir: " . (is_writable($uploadDir) ? 'EVET' : 'HAYIR') . "</p>";
    }
    exit;
}
?>
<!DOCTYPE html>
<html>

<head>
    <meta charset="utf-8">
    <title>Upload Test</title>
    <style>
        body {
            font-family: monospace;
            padding: 20px;
            background: #111;
            color: #fff
        }

        input,
        button {
            margin: 10px 0;
            padding: 10px;
            border-radius: 8px;
        }
    </style>
</head>

<body>
    <h1>🧀 Resim Yükleme Testi</h1>
    <form method="POST" enctype="multipart/form-data">
        <p>Bir resim seç ve yükle:</p>
        <input type="file" name="test_file" accept="image/*"><br>
        <button type="submit" style="background:#4ade80;color:#000;font-weight:bold">Yükle</button>
    </form>
</body>

</html>