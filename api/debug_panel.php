<?php
// Geçici admin şifre sıfırlama + dosya yükleme testi
header('Content-Type: text/html; charset=utf-8');

// db bağlantısı
require_once __DIR__ . '/db.php';

$action = $_GET['action'] ?? '';

// ------ ŞİFRE SIFIRLA ------
if ($action === 'reset_password') {
    $email = $_GET['email'] ?? '';
    $newpass = $_GET['pass'] ?? 'Admin1234!';
    $hash = password_hash($newpass, PASSWORD_DEFAULT);
    $stmt = $pdo->prepare("UPDATE users SET password = ? WHERE email = ?");
    if ($stmt->execute([$hash, $email])) {
        echo "<p style='color:green'>✅ Şifre güncellendi! Email: $email | Yeni şifre: $newpass</p>";
    } else {
        echo "<p style='color:red'>❌ Güncelleme başarısız.</p>";
    }

    // ------ KULLANICILARI LISTELE ------
} elseif ($action === 'list_users') {
    $rows = $pdo->query("SELECT id, username, email, role FROM users")->fetchAll();
    echo "<h2>Kullanıcılar:</h2><table border='1' cellpadding='8'>";
    echo "<tr><th>ID</th><th>Kullanıcı Adı</th><th>Email</th><th>Rol</th><th>İşlem</th></tr>";
    foreach ($rows as $r) {
        $enc_email = urlencode($r['email']);
        echo "<tr><td>{$r['id']}</td><td>{$r['username']}</td><td>{$r['email']}</td><td>{$r['role']}</td>";
        echo "<td><a href='?action=reset_password&email=$enc_email&pass=Admin1234!' style='color:green'>Şifreyi Admin1234! yap</a></td></tr>";
    }
    echo "</table>";

    // ------ DOSYA YÜKLEME TESTI ------
} elseif ($action === 'test_upload' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $uploadDir = __DIR__ . '/../images/cheeses/';
    $f = $_FILES['img'] ?? null;
    if (!$f) {
        echo "Dosya gelmedi.";
        exit;
    }
    echo "<pre>FILES: " . print_r($f, true) . "</pre>";
    if ($f['error'] === 0) {
        $dest = $uploadDir . 'manual_test_' . time() . '.' . pathinfo($f['name'], PATHINFO_EXTENSION);
        if (move_uploaded_file($f['tmp_name'], $dest)) {
            echo "<p style='color:green'>✅ Başarıyla yüklendi: $dest</p>";
        } else {
            echo "<p style='color:red'>❌ move_uploaded_file başarısız! Klasör yazılabilir mi: " . (is_writable($uploadDir) ? 'EVET' : 'HAYIR') . "</p>";
        }
    } else {
        echo "<p style='color:red'>❌ PHP dosya hatası: " . $f['error'] . "</p>";
    }

    // ------ ANA SAYFA ------
} else {
    ?>
    <!DOCTYPE html>
    <html>

    <head>
        <meta charset="utf-8">
        <title>Debug</title>
        <style>
            body {
                font-family: monospace;
                padding: 20px;
                background: #111;
                color: #fff
            }

            a {
                color: #4ade80
            }

            button,
            input {
                padding: 10px;
                border-radius: 8px;
                margin: 5px
            }
        </style>
    </head>

    <body>
        <h1>🧀 Debug Paneli</h1>

        <h2>1. Kullanıcıları Listele ve Şifre Sıfırla</h2>
        <a href="?action=list_users">Kullanıcıları Göster</a>

        <h2>2. Resim Yükleme Testi</h2>
        <form method="POST" action="?action=test_upload" enctype="multipart/form-data">
            <input type="file" name="img" accept="image/*">
            <button type="submit" style="background:#4ade80;color:#000">Yükle</button>
        </form>
    </body>

    </html>
<?php } ?>