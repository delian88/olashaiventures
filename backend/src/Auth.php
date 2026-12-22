<?php

declare(strict_types=1);

namespace OlaShai;

use PDO;

final class Auth
{
    public static function login(PDO $pdo, string $email, string $password): ?array
    {
        $stmt = $pdo->prepare('SELECT id, email, password_hash, name FROM admins WHERE LOWER(email) = LOWER(:email) LIMIT 1');
        $stmt->execute([':email' => trim($email)]);
        $admin = $stmt->fetch();

        if (!is_array($admin) || !password_verify($password, (string) $admin['password_hash'])) {
            return null;
        }

        // Purge expired sessions
        $pdo->exec("DELETE FROM admin_sessions WHERE expires_at < CURRENT_TIMESTAMP");

        $token = bin2hex(random_bytes(32));
        // Persistent session until explicit logout (10-year horizon)
        $expiresAt = gmdate('Y-m-d H:i:s', time() + 315360000);

        $ins = $pdo->prepare(
            'INSERT INTO admin_sessions (token, admin_id, expires_at) VALUES (:token, :admin_id, :expires_at)'
        );
        $ins->execute([
            ':token' => $token,
            ':admin_id' => (int) $admin['id'],
            ':expires_at' => $expiresAt,
        ]);

        return [
            'token' => $token,
            'expiresAt' => $expiresAt,
            'admin' => [
                'id' => (int) $admin['id'],
                'email' => $admin['email'],
                'name' => $admin['name'],
            ],
        ];
    }

    public static function logout(PDO $pdo, string $token): void
    {
        if ($token === '') {
            return;
        }
        $stmt = $pdo->prepare('DELETE FROM admin_sessions WHERE token = :token');
        $stmt->execute([':token' => $token]);
    }

    public static function extractBearerToken(): string
    {
        $header = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '';
        if ($header === '' && function_exists('getallheaders')) {
            $headers = getallheaders();
            $header = $headers['Authorization'] ?? $headers['authorization'] ?? '';
        }
        if (preg_match('/^Bearer\s+([a-f0-9]{32,128})$/i', trim((string) $header), $m)) {
            return $m[1];
        }
        return '';
    }

    public static function requireAdmin(PDO $pdo): array
    {
        $token = self::extractBearerToken();
        if ($token === '') {
            Response::error('Authentication required.', 401);
        }

        $stmt = $pdo->prepare(
            'SELECT a.id, a.email, a.name, s.expires_at
             FROM admin_sessions s
             INNER JOIN admins a ON a.id = s.admin_id
             WHERE s.token = :token
             LIMIT 1'
        );
        $stmt->execute([':token' => $token]);
        $row = $stmt->fetch();

        if (!is_array($row) || strtotime((string) $row['expires_at']) < time()) {
            Response::error('Session expired or invalid. Please sign in again.', 401);
        }

        return [
            'id' => (int) $row['id'],
            'email' => $row['email'],
            'name' => $row['name'],
            'token' => $token,
        ];
    }
}
