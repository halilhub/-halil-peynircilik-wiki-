# Halil Peynircilik - Web Sitesi Kurulum Kılavuzu

Bu proje, React (Frontend) ve PHP (Backend) kullanılarak geliştirilmiş bir web uygulamasıdır.

## 🛠️ Gereksinimler

- **Node.js**: (v18+)
- **PHP**: (v8.0+)
- **MySQL**: (Veritabanı için)
- **Composer**: (Opsiyonel, bağımlılıklar için)

## 🚀 Hızlı Başlangıç

### 1. Veritabanı Kurulumu

1. MySQL sunucunuzu başlatın.
2. `install_db.sql` dosyasını kullanarak `halil_peynircilik_wiki` veritabanını oluşturun ve tabloları içe aktarın:
   ```bash
   mysql -u [kullanıcı_adı] -p < install_db.sql
   ```
   *(Eğer `admin/admin123` dışında bir kullanıcı kullanacaksanız `api/db.php` dosyasını güncelleyin.)*

### 2. Backend (PHP) Sunucusunu Başlatma

API'nin çalışması için PHP geliştirme sunucusunu başlatmanız gerekir:
```bash
# Proje kök dizinindeyken
php -S localhost:8000 -t api/
```

### 3. Frontend (React + Vite) Başlatma

Bağımlılıkları yükleyin ve geliştirme sunucusunu çalıştırın:
```bash
# Proje kök dizinindeyken
npm install
npm run dev
```

## 🔐 Yönetici Bilgileri

Varsayılan admin hesabı:
- **E-posta:** `admin@halilpeynircilik.com`
- **Şifre:** `admin123`

## 📁 Proje Yapısı

- `src/`: React bileşenleri ve sayfaları.
- `api/`: PHP backend dosyaları.
- `install_db.sql`: Veritabanı şeması ve başlangıç verileri.
