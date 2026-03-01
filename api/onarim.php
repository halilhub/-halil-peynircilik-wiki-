<?php
header('Content-Type: text/html; charset=utf-8');

$files_fixed = [];
$errors = [];

// =============================================
// 1. admin.php içindeki yanlış yolu düzelt
// =============================================
$admin_path = __DIR__ . '/admin.php';
if (file_exists($admin_path)) {
    $content = file_get_contents($admin_path);
    $new_content = str_replace('../public/images/cheeses/', '../images/cheeses/', $content);
    if ($content !== $new_content) {
        if (file_put_contents($admin_path, $new_content)) {
            $files_fixed[] = 'admin.php: Yanlış resim yolu düzeltildi ✅';
        } else {
            $errors[] = 'admin.php: Yazma hatası ❌';
        }
    } else {
        $files_fixed[] = 'admin.php: Zaten doğru ✅';
    }
} else {
    $errors[] = 'admin.php bulunamadı ❌';
}

// =============================================
// 2. encyclopedia.php içindeki yanlış yolu düzelt
// =============================================
$enc_path = __DIR__ . '/encyclopedia.php';
if (file_exists($enc_path)) {
    $content = file_get_contents($enc_path);
    $new_content = str_replace('../public/images/cheeses/', '../images/cheeses/', $content);
    if ($content !== $new_content) {
        if (file_put_contents($enc_path, $new_content)) {
            $files_fixed[] = 'encyclopedia.php: Yanlış resim yolu düzeltildi ✅';
        } else {
            $errors[] = 'encyclopedia.php: Yazma hatası ❌';
        }
    } else {
        $files_fixed[] = 'encyclopedia.php: Zaten doğru ✅';
    }
} else {
    $errors[] = 'encyclopedia.php bulunamadı ❌';
}

// =============================================
// 3. images/cheeses klasörlerini kontrol et ve oluştur
// =============================================
$cheeses_dir = __DIR__ . '/../images/cheeses';
$profiles_dir = __DIR__ . '/../images/profiles';

if (!is_dir($cheeses_dir)) {
    if (mkdir($cheeses_dir, 0777, true)) {
        $files_fixed[] = 'images/cheeses klasörü oluşturuldu ✅';
    } else {
        $errors[] = 'images/cheeses klasörü oluşturulamadı ❌';
    }
} else {
    chmod($cheeses_dir, 0777);
    $files_fixed[] = 'images/cheeses klasörü mevcut, izin 777 yapıldı ✅';
}

if (!is_dir($profiles_dir)) {
    if (mkdir($profiles_dir, 0777, true)) {
        $files_fixed[] = 'images/profiles klasörü oluşturuldu ✅';
    } else {
        $errors[] = 'images/profiles klasörü oluşturulamadı ❌';
    }
} else {
    chmod($profiles_dir, 0777);
    $files_fixed[] = 'images/profiles klasörü mevcut, izin 777 yapıldı ✅';
}

// =============================================
// 4. Test yüklemesi simülasyonu
// =============================================
$test_file = $cheeses_dir . '/test_izin.txt';
$write_ok = @file_put_contents($test_file, 'test') !== false;
if ($write_ok) {
    unlink($test_file);
    $files_fixed[] = 'Resim klasörüne yazma izni: OK ✅';
} else {
    $errors[] = 'Resim klasörüne yazma izni YOK - Bu yüzden resim yüklenemiyor! ❌';
}
?>
<!DOCTYPE html>
<html>

<head>
    <meta charset="utf-8">
    <title>Onarım Raporu</title>
    <style>
        body {
            font-family: monospace;
            background: #0a0a0a;
            color: #fff;
            padding: 40px;
        }

        h1 {
            color: #4ade80;
        }

        .ok {
            color: #4ade80;
        }

        .err {
            color: #f87171;
            font-weight: bold;
        }

        .box {
            background: #111;
            border: 1px solid #333;
            padding: 20px;
            border-radius: 12px;
            margin: 20px 0;
        }
    </style>
</head>

<body>
    <h1>🧀 Halil Peynircilik – Otomatik Onarım</h1>
    <div class="box">
        <h2>Yapılan İşlemler:</h2>
        <?php foreach ($files_fixed as $msg): ?>
            <p class="ok">
                <?= htmlspecialchars($msg) ?>
            </p>
        <?php endforeach; ?>
        <?php foreach ($errors as $err): ?>
            <p class="err">
                <?= htmlspecialchars($err) ?>
            </p>
        <?php endforeach; ?>
    </div>
    <?php if (empty($errors)): ?>
        <div class="box">
            <p class="ok" style="font-size:1.3em">✅ TÜM SORUNLAR GİDERİLDİ! Artık siteye gidip peynir ekle/düzenle
                yapabilirsin.</p>
            <p>Bu sayfayı kapat ve siteyi test et: <a href="https://halilpeynircilik.online"
                    style="color:#4ade80">halilpeynircilik.online</a></p>
        </div>
    <?php else: ?>
        <div class="box">
            <p class="err">Yukarıdaki hataları bana bildir!</p>
        </div>
    <?php endif; ?>
</body>

</html>