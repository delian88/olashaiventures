<?php

declare(strict_types=1);

namespace OlaShai;

use PDO;

final class CmsRepository
{
    public static function getAllSiteData(PDO $pdo): array
    {
        return [
            'company' => self::getSetting($pdo, 'company', SiteData::all()['company']),
            'capabilities' => self::getSetting($pdo, 'capabilities', SiteData::all()['capabilities']),
            'heroSlides' => self::getHeroSlides($pdo),
            'facts' => self::getFacts($pdo),
            'features' => self::getFeatures($pdo),
            'services' => self::getServices($pdo),
            'projects' => self::getProjects($pdo),
            'team' => self::getTeam($pdo),
            'testimonials' => self::getTestimonials($pdo),
        ];
    }

    public static function getThemeSettings(PDO $pdo): array
    {
        $saved = self::getSetting($pdo, 'theme_settings', ThemeSettings::defaults());
        return array_merge(ThemeSettings::defaults(), is_array($saved) ? $saved : []);
    }

    public static function saveThemeSettings(PDO $pdo, array $input): array
    {
        $current = self::getThemeSettings($pdo);
        $enabled = array_key_exists('enabled', $input) ? (bool) $input['enabled'] : $current['enabled'];
        $activeTheme = is_string($input['activeTheme'] ?? null) && in_array($input['activeTheme'], ThemeSettings::VALID_THEMES, true)
            ? $input['activeTheme']
            : $current['activeTheme'];
        $showEffects = array_key_exists('showEffects', $input) ? (bool) $input['showEffects'] : $current['showEffects'];
        $bannerText = array_key_exists('bannerText', $input)
            ? Validator::cleanString($input['bannerText'], 240)
            : $current['bannerText'];

        $next = [
            'enabled' => $enabled,
            'activeTheme' => $activeTheme,
            'showEffects' => $showEffects,
            'bannerText' => $bannerText,
            'updated_at' => gmdate('c'),
        ];

        self::saveSetting($pdo, 'theme_settings', $next);
        return $next;
    }

    public static function updateSection(PDO $pdo, string $section, mixed $payload): array
    {
        $pdo->beginTransaction();
        try {
            switch ($section) {
                case 'company':
                    if (!is_array($payload)) {
                        throw new \InvalidArgumentException('Invalid company payload.');
                    }
                    $current = self::getSetting($pdo, 'company', SiteData::all()['company']);
                    $merged = array_merge($current, $payload);
                    self::saveSetting($pdo, 'company', $merged);
                    break;

                case 'capabilities':
                    if (!is_array($payload)) {
                        throw new \InvalidArgumentException('Invalid capabilities payload.');
                    }
                    $clean = array_values(array_filter(array_map(
                        static fn($v) => Validator::cleanString($v, 140),
                        $payload
                    ), static fn($v) => $v !== ''));
                    self::saveSetting($pdo, 'capabilities', $clean);
                    break;

                case 'heroSlides':
                    if (!is_array($payload)) {
                        throw new \InvalidArgumentException('Invalid heroSlides payload.');
                    }
                    $pdo->exec('DELETE FROM hero_slides');
                    $stmt = $pdo->prepare(
                        'INSERT INTO hero_slides (eyebrow, title, image, cta_label, cta_link, sort_order) VALUES (:eyebrow, :title, :image, :cta_label, :cta_link, :sort_order)'
                    );
                    foreach (array_values($payload) as $idx => $s) {
                        if (!is_array($s)) continue;
                        $stmt->execute([
                            ':eyebrow' => Validator::cleanString($s['eyebrow'] ?? '', 200),
                            ':title' => Validator::cleanString($s['title'] ?? '', 255),
                            ':image' => Validator::cleanString($s['image'] ?? '/img/electric.jpg', 255),
                            ':cta_label' => Validator::cleanString($s['ctaLabel'] ?? 'Explore More', 100),
                            ':cta_link' => Validator::cleanString($s['ctaLink'] ?? '/about', 150),
                            ':sort_order' => $idx,
                        ]);
                    }
                    break;

                case 'facts':
                    if (!is_array($payload)) {
                        throw new \InvalidArgumentException('Invalid facts payload.');
                    }
                    $pdo->exec('DELETE FROM facts');
                    $stmt = $pdo->prepare(
                        'INSERT INTO facts (icon, value, label, sort_order) VALUES (:icon, :value, :label, :sort_order)'
                    );
                    foreach (array_values($payload) as $idx => $f) {
                        if (!is_array($f)) continue;
                        $stmt->execute([
                            ':icon' => Validator::cleanString($f['icon'] ?? 'fa-certificate', 80),
                            ':value' => max(0, (int) ($f['value'] ?? 0)),
                            ':label' => Validator::cleanString($f['label'] ?? '', 120),
                            ':sort_order' => $idx,
                        ]);
                    }
                    break;

                case 'features':
                    if (!is_array($payload)) {
                        throw new \InvalidArgumentException('Invalid features payload.');
                    }
                    $pdo->exec('DELETE FROM features');
                    $stmt = $pdo->prepare(
                        'INSERT INTO features (title, description, sort_order) VALUES (:title, :description, :sort_order)'
                    );
                    foreach (array_values($payload) as $idx => $f) {
                        if (!is_array($f)) continue;
                        $stmt->execute([
                            ':title' => Validator::cleanString($f['title'] ?? '', 180),
                            ':description' => Validator::cleanString($f['description'] ?? '', 1000),
                            ':sort_order' => $idx,
                        ]);
                    }
                    break;

                case 'services':
                    if (!is_array($payload)) {
                        throw new \InvalidArgumentException('Invalid services payload.');
                    }
                    $pdo->exec('DELETE FROM services');
                    $stmt = $pdo->prepare(
                        'INSERT INTO services (slug, title, image, description, sort_order) VALUES (:slug, :title, :image, :description, :sort_order)'
                    );
                    foreach (array_values($payload) as $idx => $s) {
                        if (!is_array($s)) continue;
                        $title = Validator::cleanString($s['title'] ?? '', 180);
                        $slug = Validator::cleanString($s['id'] ?? '', 150) ?: strtolower(preg_replace('/[^a-z0-9]+/i', '-', $title) ?: ('service-' . ($idx + 1)));
                        $stmt->execute([
                            ':slug' => $slug,
                            ':title' => $title,
                            ':image' => Validator::cleanString($s['image'] ?? '/img/service-1.jpg', 255),
                            ':description' => Validator::cleanString($s['description'] ?? '', 1500),
                            ':sort_order' => $idx,
                        ]);
                    }
                    break;

                case 'projects':
                    if (!is_array($payload)) {
                        throw new \InvalidArgumentException('Invalid projects payload.');
                    }
                    $pdo->exec('DELETE FROM projects');
                    $stmt = $pdo->prepare(
                        'INSERT INTO projects (title, image, sort_order) VALUES (:title, :image, :sort_order)'
                    );
                    foreach (array_values($payload) as $idx => $p) {
                        if (!is_array($p)) continue;
                        $stmt->execute([
                            ':title' => Validator::cleanString($p['title'] ?? '', 180),
                            ':image' => Validator::cleanString($p['image'] ?? '/img/project-1.jpg', 255),
                            ':sort_order' => $idx,
                        ]);
                    }
                    break;

                case 'team':
                    if (!is_array($payload)) {
                        throw new \InvalidArgumentException('Invalid team payload.');
                    }
                    $pdo->exec('DELETE FROM team_members');
                    $stmt = $pdo->prepare(
                        'INSERT INTO team_members (name, role, image, facebook, twitter, instagram, sort_order) VALUES (:name, :role, :image, :facebook, :twitter, :instagram, :sort_order)'
                    );
                    foreach (array_values($payload) as $idx => $m) {
                        if (!is_array($m)) continue;
                        $social = is_array($m['social'] ?? null) ? $m['social'] : [];
                        $stmt->execute([
                            ':name' => Validator::cleanString($m['name'] ?? '', 150),
                            ':role' => Validator::cleanString($m['role'] ?? '', 120),
                            ':image' => Validator::cleanString($m['image'] ?? '/img/profile.png', 255),
                            ':facebook' => Validator::cleanString($social['facebook'] ?? '#', 255),
                            ':twitter' => Validator::cleanString($social['twitter'] ?? '#', 255),
                            ':instagram' => Validator::cleanString($social['instagram'] ?? '#', 255),
                            ':sort_order' => $idx,
                        ]);
                    }
                    break;

                case 'testimonials':
                    if (!is_array($payload)) {
                        throw new \InvalidArgumentException('Invalid testimonials payload.');
                    }
                    $pdo->exec('DELETE FROM testimonials');
                    $stmt = $pdo->prepare(
                        'INSERT INTO testimonials (quote, name, role, image, sort_order) VALUES (:quote, :name, :role, :image, :sort_order)'
                    );
                    foreach (array_values($payload) as $idx => $t) {
                        if (!is_array($t)) continue;
                        $stmt->execute([
                            ':quote' => Validator::cleanString($t['quote'] ?? '', 1500),
                            ':name' => Validator::cleanString($t['name'] ?? '', 150),
                            ':role' => Validator::cleanString($t['role'] ?? '', 120),
                            ':image' => Validator::cleanString($t['image'] ?? '/img/profile.png', 255),
                            ':sort_order' => $idx,
                        ]);
                    }
                    break;

                default:
                    throw new \InvalidArgumentException("Unknown section: {$section}");
            }

            $pdo->commit();
        } catch (\Throwable $e) {
            if ($pdo->inTransaction()) {
                $pdo->rollBack();
            }
            throw $e;
        }

        return self::getAllSiteData($pdo);
    }

    public static function getInbox(PDO $pdo): array
    {
        $contacts = $pdo->query('SELECT * FROM contact_messages ORDER BY id DESC LIMIT 50')->fetchAll();
        $quotes = $pdo->query('SELECT * FROM quote_requests ORDER BY id DESC LIMIT 50')->fetchAll();
        $subscribers = $pdo->query('SELECT * FROM newsletter_subscribers ORDER BY id DESC LIMIT 100')->fetchAll();

        return [
            'contacts' => $contacts,
            'quotes' => $quotes,
            'subscribers' => $subscribers,
        ];
    }

    public static function getHeroSlides(PDO $pdo): array
    {
        $rows = $pdo->query('SELECT id, eyebrow, title, image, cta_label, cta_link FROM hero_slides ORDER BY sort_order ASC, id ASC')->fetchAll();
        return array_map(static fn($r) => [
            'id' => (int) $r['id'],
            'eyebrow' => $r['eyebrow'],
            'title' => $r['title'],
            'image' => $r['image'],
            'ctaLabel' => $r['cta_label'],
            'ctaLink' => $r['cta_link'],
        ], $rows);
    }

    public static function getFacts(PDO $pdo): array
    {
        $rows = $pdo->query('SELECT id, icon, value, label FROM facts ORDER BY sort_order ASC, id ASC')->fetchAll();
        return array_map(static fn($r) => [
            'id' => (int) $r['id'],
            'icon' => $r['icon'],
            'value' => (int) $r['value'],
            'label' => $r['label'],
        ], $rows);
    }

    public static function getFeatures(PDO $pdo): array
    {
        $rows = $pdo->query('SELECT id, title, description FROM features ORDER BY sort_order ASC, id ASC')->fetchAll();
        return array_map(static fn($r) => [
            'id' => (int) $r['id'],
            'title' => $r['title'],
            'description' => $r['description'],
        ], $rows);
    }

    public static function getServices(PDO $pdo): array
    {
        $rows = $pdo->query('SELECT slug, title, image, description FROM services ORDER BY sort_order ASC, id ASC')->fetchAll();
        return array_map(static fn($r) => [
            'id' => $r['slug'],
            'title' => $r['title'],
            'image' => $r['image'],
            'description' => $r['description'],
        ], $rows);
    }

    public static function getProjects(PDO $pdo): array
    {
        $rows = $pdo->query('SELECT id, title, image FROM projects ORDER BY sort_order ASC, id ASC')->fetchAll();
        return array_map(static fn($r) => [
            'id' => (int) $r['id'],
            'title' => $r['title'],
            'image' => $r['image'],
        ], $rows);
    }

    public static function getTeam(PDO $pdo): array
    {
        $rows = $pdo->query('SELECT id, name, role, image, facebook, twitter, instagram FROM team_members ORDER BY sort_order ASC, id ASC')->fetchAll();
        return array_map(static fn($r) => [
            'id' => (int) $r['id'],
            'name' => $r['name'],
            'role' => $r['role'],
            'image' => $r['image'],
            'social' => [
                'facebook' => $r['facebook'],
                'twitter' => $r['twitter'],
                'instagram' => $r['instagram'],
            ],
        ], $rows);
    }

    public static function getTestimonials(PDO $pdo): array
    {
        $rows = $pdo->query('SELECT id, quote, name, role, image FROM testimonials ORDER BY sort_order ASC, id ASC')->fetchAll();
        return array_map(static fn($r) => [
            'id' => (int) $r['id'],
            'quote' => $r['quote'],
            'name' => $r['name'],
            'role' => $r['role'],
            'image' => $r['image'],
        ], $rows);
    }

    private static function getSetting(PDO $pdo, string $key, array $default): array
    {
        $stmt = $pdo->prepare('SELECT setting_value FROM site_settings WHERE setting_key = :k LIMIT 1');
        $stmt->execute([':k' => $key]);
        $raw = $stmt->fetchColumn();
        if (!is_string($raw) || trim($raw) === '') {
            return $default;
        }
        $decoded = json_decode($raw, true);
        return is_array($decoded) ? $decoded : $default;
    }

    private static function saveSetting(PDO $pdo, string $key, array $value): void
    {
        $json = json_encode($value, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
        if (Database::driver() === 'mysql') {
            $stmt = $pdo->prepare(
                'INSERT INTO site_settings (setting_key, setting_value, updated_at) VALUES (:k, :v, CURRENT_TIMESTAMP)
                 ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value), updated_at = CURRENT_TIMESTAMP'
            );
        } else {
            $stmt = $pdo->prepare(
                'INSERT INTO site_settings (setting_key, setting_value, updated_at) VALUES (:k, :v, CURRENT_TIMESTAMP)
                 ON CONFLICT(setting_key) DO UPDATE SET setting_value = excluded.setting_value, updated_at = CURRENT_TIMESTAMP'
            );
        }
        $stmt->execute([':k' => $key, ':v' => $json]);
    }
}
