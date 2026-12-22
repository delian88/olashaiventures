<?php

declare(strict_types=1);

namespace OlaShai;

final class Cors
{
    public static function apply(): void
    {
        $allowedOriginsEnv = getenv('ALLOWED_ORIGINS') ?: 'http://localhost:5173,http://127.0.0.1:5173,https://olashai.com,https://www.olashai.com,https://olashaiventure.vercel.app';
        $allowedOrigins = array_map('trim', explode(',', $allowedOriginsEnv));
        $origin = $_SERVER['HTTP_ORIGIN'] ?? '';

        if ($origin !== '' && (in_array('*', $allowedOrigins, true) || in_array($origin, $allowedOrigins, true))) {
            header('Access-Control-Allow-Origin: ' . $origin);
            header('Vary: Origin');
        } elseif (in_array('*', $allowedOrigins, true)) {
            header('Access-Control-Allow-Origin: *');
        }

        header('Access-Control-Allow-Methods: GET, POST, PUT, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type, Accept, Authorization, X-Requested-With, X-Admin-Key');
        header('Access-Control-Max-Age: 86400');

        if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
            http_response_code(204);
            exit;
        }
    }
}
