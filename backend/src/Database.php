<?php

declare(strict_types=1);

namespace OlaShai;

use PDO;

final class Database
{
    private static ?PDO $pdo = null;
    private static string $driver = 'sqlite';

    public static function connection(): PDO
    {
        if (self::$pdo instanceof PDO) {
            return self::$pdo;
        }

        Env::load();
        $dbConnection = strtolower(Env::get('DB_CONNECTION', 'sqlite'));
        $dbHost = Env::get('DB_HOST', '');
        $dbName = Env::get('DB_DATABASE', '');
        $dbUser = Env::get('DB_USERNAME', '');
        $dbPass = Env::get('DB_PASSWORD', '');
        $dbPort = Env::get('DB_PORT', '3306');

        if ($dbConnection === 'mysql' && $dbHost !== '' && $dbName !== '' && $dbUser !== '') {
            self::$driver = 'mysql';
            $dsn = "mysql:host={$dbHost};port={$dbPort};dbname={$dbName};charset=utf8mb4";
            $pdo = new PDO($dsn, $dbUser, $dbPass, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ]);
        } else {
            self::$driver = 'sqlite';
            $storageDir = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'storage';
            if (!is_dir($storageDir)) {
                mkdir($storageDir, 0755, true);
            }
            $dbPath = Env::get('DB_SQLITE_PATH', $storageDir . DIRECTORY_SEPARATOR . 'olashai.sqlite');
            $pdo = new PDO('sqlite:' . $dbPath, null, null, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            ]);
            $pdo->exec('PRAGMA foreign_keys = ON;');
            $pdo->exec('PRAGMA journal_mode = WAL;');
        }

        self::$pdo = $pdo;
        self::migrateAndSeed($pdo);
        return $pdo;
    }

    public static function driver(): string
    {
        return self::$driver;
    }

    private static function migrateAndSeed(PDO $pdo): void
    {
        $pk = self::$driver === 'mysql'
            ? 'INT AUTO_INCREMENT PRIMARY KEY'
            : 'INTEGER PRIMARY KEY AUTOINCREMENT';
        $longText = self::$driver === 'mysql' ? 'LONGTEXT' : 'TEXT';

        $statements = [
            "CREATE TABLE IF NOT EXISTS admins (
                id {$pk},
                email VARCHAR(180) NOT NULL UNIQUE,
                password_hash VARCHAR(255) NOT NULL,
                name VARCHAR(120) NOT NULL DEFAULT 'Administrator',
                created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
            )",
            "CREATE TABLE IF NOT EXISTS admin_sessions (
                token VARCHAR(128) PRIMARY KEY,
                admin_id INTEGER NOT NULL,
                expires_at DATETIME NOT NULL,
                created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
            )",
            "CREATE TABLE IF NOT EXISTS site_settings (
                setting_key VARCHAR(100) PRIMARY KEY,
                setting_value {$longText} NOT NULL,
                updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
            )",
            "CREATE TABLE IF NOT EXISTS hero_slides (
                id {$pk},
                eyebrow VARCHAR(200) NOT NULL,
                title VARCHAR(255) NOT NULL,
                image VARCHAR(255) NOT NULL,
                cta_label VARCHAR(100) NOT NULL DEFAULT 'Explore More',
                cta_link VARCHAR(150) NOT NULL DEFAULT '/about',
                sort_order INTEGER NOT NULL DEFAULT 0
            )",
            "CREATE TABLE IF NOT EXISTS facts (
                id {$pk},
                icon VARCHAR(80) NOT NULL DEFAULT 'fa-certificate',
                value INTEGER NOT NULL DEFAULT 0,
                label VARCHAR(120) NOT NULL,
                sort_order INTEGER NOT NULL DEFAULT 0
            )",
            "CREATE TABLE IF NOT EXISTS features (
                id {$pk},
                title VARCHAR(180) NOT NULL,
                description TEXT NOT NULL,
                sort_order INTEGER NOT NULL DEFAULT 0
            )",
            "CREATE TABLE IF NOT EXISTS services (
                id {$pk},
                slug VARCHAR(150) NOT NULL,
                title VARCHAR(180) NOT NULL,
                image VARCHAR(255) NOT NULL,
                description TEXT NOT NULL,
                sort_order INTEGER NOT NULL DEFAULT 0
            )",
            "CREATE TABLE IF NOT EXISTS projects (
                id {$pk},
                title VARCHAR(180) NOT NULL,
                image VARCHAR(255) NOT NULL,
                sort_order INTEGER NOT NULL DEFAULT 0
            )",
            "CREATE TABLE IF NOT EXISTS team_members (
                id {$pk},
                name VARCHAR(150) NOT NULL,
                role VARCHAR(120) NOT NULL,
                image VARCHAR(255) NOT NULL,
                facebook VARCHAR(255) NOT NULL DEFAULT '#',
                twitter VARCHAR(255) NOT NULL DEFAULT '#',
                instagram VARCHAR(255) NOT NULL DEFAULT '#',
                sort_order INTEGER NOT NULL DEFAULT 0
            )",
            "CREATE TABLE IF NOT EXISTS testimonials (
                id {$pk},
                quote TEXT NOT NULL,
                name VARCHAR(150) NOT NULL,
                role VARCHAR(120) NOT NULL,
                image VARCHAR(255) NOT NULL,
                sort_order INTEGER NOT NULL DEFAULT 0
            )",
            "CREATE TABLE IF NOT EXISTS contact_messages (
                id {$pk},
                name VARCHAR(120) NOT NULL,
                email VARCHAR(180) NOT NULL,
                subject VARCHAR(200) NOT NULL,
                message TEXT NOT NULL,
                confirmation_sent INTEGER NOT NULL DEFAULT 0,
                created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
            )",
            "CREATE TABLE IF NOT EXISTS quote_requests (
                id {$pk},
                name VARCHAR(120) NOT NULL,
                email VARCHAR(180) NOT NULL,
                phone VARCHAR(50) NOT NULL,
                service VARCHAR(180) NOT NULL,
                details TEXT NOT NULL,
                confirmation_sent INTEGER NOT NULL DEFAULT 0,
                created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
            )",
            "CREATE TABLE IF NOT EXISTS newsletter_subscribers (
                id {$pk},
                email VARCHAR(180) NOT NULL UNIQUE,
                created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
            )",
            "CREATE TABLE IF NOT EXISTS page_views (
                id {$pk},
                path VARCHAR(200) NOT NULL,
                visitor_hash VARCHAR(64) NOT NULL,
                device_type VARCHAR(30) NOT NULL DEFAULT 'Desktop',
                source VARCHAR(40) NOT NULL DEFAULT 'Direct',
                referrer VARCHAR(255) NOT NULL DEFAULT '',
                created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
            )",
        ];

        foreach ($statements as $sql) {
            $pdo->exec($sql);
        }

        self::seedDefaults($pdo);
    }

    private static function seedDefaults(PDO $pdo): void
    {
        // Seed default admin account if admins table is empty
        $adminCount = (int) $pdo->query('SELECT COUNT(*) FROM admins')->fetchColumn();
        if ($adminCount === 0) {
            $adminEmail = Env::get('ADMIN_EMAIL', 'info@olashai.com');
            $adminPassword = Env::get('ADMIN_PASSWORD', 'Admin@webmaster$1');
            $stmt = $pdo->prepare(
                'INSERT INTO admins (email, password_hash, name) VALUES (:email, :hash, :name)'
            );
            $stmt->execute([
                ':email' => strtolower($adminEmail),
                ':hash' => password_hash($adminPassword, PASSWORD_DEFAULT),
                ':name' => 'Ola Shai Webmaster',
            ]);
        }

        $defaults = SiteData::all();

        // Seed site_settings keys if missing
        self::seedSettingIfMissing($pdo, 'company', $defaults['company']);
        self::seedSettingIfMissing($pdo, 'capabilities', $defaults['capabilities']);
        self::seedSettingIfMissing($pdo, 'theme_settings', ThemeSettings::defaults());

        // One-time migration from legacy Ejigbo/placeholder values to updated Victoria Island & team details
        $companyRaw = $pdo->query("SELECT setting_value FROM site_settings WHERE setting_key = 'company' LIMIT 1")->fetchColumn();
        if (is_string($companyRaw)) {
            $companyData = json_decode($companyRaw, true);
            if (is_array($companyData) && (($companyData['phone'] ?? '') === '+234 803 486 5147' || str_contains(strtoupper((string) ($companyData['address'] ?? '')), 'EJIGBO'))) {
                $companyData['phone'] = '+234 903 974 2885';
                $companyData['phoneSecondary'] = '+234 901 711 9044';
                $companyData['address'] = '11b Sapara Williams Close, Off Adeola Odeku, Victoria Island, Lagos';
                $companyData['mapDirectionUrl'] = 'https://www.google.com/maps/search/?api=1&query=11b+Sapara+Williams+Close+Off+Adeola+Odeku+Victoria+Island+Lagos';
                if (($companyData['email'] ?? '') === 'info@olashaiventures.com') {
                    $companyData['email'] = 'info@olashai.com';
                }
                if (($companyData['supportEmail'] ?? '') === 'support@olashaiventures.com') {
                    $companyData['supportEmail'] = 'support@olashai.com';
                }
                $upd = $pdo->prepare("UPDATE site_settings SET setting_value = :v, updated_at = CURRENT_TIMESTAMP WHERE setting_key = 'company'");
                $upd->execute([':v' => json_encode($companyData, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)]);
            }
        }
        $pdo->exec("UPDATE team_members SET name = 'Olanrewaju Victor', role = 'Project Manager' WHERE name = 'Project Lead'");
        $pdo->exec("UPDATE team_members SET name = 'Balogun Oscar', role = 'Lead Engineer' WHERE name = 'Lead Engineer'");

        if ((int) $pdo->query('SELECT COUNT(*) FROM hero_slides')->fetchColumn() === 0) {
            $stmt = $pdo->prepare(
                'INSERT INTO hero_slides (eyebrow, title, image, cta_label, cta_link, sort_order) VALUES (:eyebrow, :title, :image, :cta_label, :cta_link, :sort_order)'
            );
            foreach ($defaults['heroSlides'] as $idx => $s) {
                $stmt->execute([
                    ':eyebrow' => $s['eyebrow'],
                    ':title' => $s['title'],
                    ':image' => $s['image'],
                    ':cta_label' => $s['ctaLabel'],
                    ':cta_link' => $s['ctaLink'],
                    ':sort_order' => $idx,
                ]);
            }
        }

        if ((int) $pdo->query('SELECT COUNT(*) FROM facts')->fetchColumn() === 0) {
            $stmt = $pdo->prepare(
                'INSERT INTO facts (icon, value, label, sort_order) VALUES (:icon, :value, :label, :sort_order)'
            );
            foreach ($defaults['facts'] as $idx => $f) {
                $stmt->execute([
                    ':icon' => $f['icon'],
                    ':value' => (int) $f['value'],
                    ':label' => $f['label'],
                    ':sort_order' => $idx,
                ]);
            }
        }

        if ((int) $pdo->query('SELECT COUNT(*) FROM features')->fetchColumn() === 0) {
            $stmt = $pdo->prepare(
                'INSERT INTO features (title, description, sort_order) VALUES (:title, :description, :sort_order)'
            );
            foreach ($defaults['features'] as $idx => $f) {
                $stmt->execute([
                    ':title' => $f['title'],
                    ':description' => $f['description'],
                    ':sort_order' => $idx,
                ]);
            }
        }

        if ((int) $pdo->query('SELECT COUNT(*) FROM services')->fetchColumn() === 0) {
            $stmt = $pdo->prepare(
                'INSERT INTO services (slug, title, image, description, sort_order) VALUES (:slug, :title, :image, :description, :sort_order)'
            );
            foreach ($defaults['services'] as $idx => $s) {
                $stmt->execute([
                    ':slug' => $s['id'],
                    ':title' => $s['title'],
                    ':image' => $s['image'],
                    ':description' => $s['description'],
                    ':sort_order' => $idx,
                ]);
            }
        }

        if ((int) $pdo->query('SELECT COUNT(*) FROM projects')->fetchColumn() === 0) {
            $stmt = $pdo->prepare(
                'INSERT INTO projects (title, image, sort_order) VALUES (:title, :image, :sort_order)'
            );
            foreach ($defaults['projects'] as $idx => $p) {
                $stmt->execute([
                    ':title' => $p['title'],
                    ':image' => $p['image'],
                    ':sort_order' => $idx,
                ]);
            }
        }

        if ((int) $pdo->query('SELECT COUNT(*) FROM team_members')->fetchColumn() === 0) {
            $stmt = $pdo->prepare(
                'INSERT INTO team_members (name, role, image, facebook, twitter, instagram, sort_order) VALUES (:name, :role, :image, :facebook, :twitter, :instagram, :sort_order)'
            );
            foreach ($defaults['team'] as $idx => $m) {
                $stmt->execute([
                    ':name' => $m['name'],
                    ':role' => $m['role'],
                    ':image' => $m['image'],
                    ':facebook' => $m['social']['facebook'] ?? '#',
                    ':twitter' => $m['social']['twitter'] ?? '#',
                    ':instagram' => $m['social']['instagram'] ?? '#',
                    ':sort_order' => $idx,
                ]);
            }
        }

        if ((int) $pdo->query('SELECT COUNT(*) FROM testimonials')->fetchColumn() === 0) {
            $stmt = $pdo->prepare(
                'INSERT INTO testimonials (quote, name, role, image, sort_order) VALUES (:quote, :name, :role, :image, :sort_order)'
            );
            foreach ($defaults['testimonials'] as $idx => $t) {
                $stmt->execute([
                    ':quote' => $t['quote'],
                    ':name' => $t['name'],
                    ':role' => $t['role'],
                    ':image' => $t['image'],
                    ':sort_order' => $idx,
                ]);
            }
        }
    }

    private static function seedSettingIfMissing(PDO $pdo, string $key, array $value): void
    {
        $check = $pdo->prepare('SELECT COUNT(*) FROM site_settings WHERE setting_key = :k');
        $check->execute([':k' => $key]);
        if ((int) $check->fetchColumn() === 0) {
            $ins = $pdo->prepare(
                'INSERT INTO site_settings (setting_key, setting_value) VALUES (:k, :v)'
            );
            $ins->execute([
                ':k' => $key,
                ':v' => json_encode($value, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE),
            ]);
        }
    }
}
