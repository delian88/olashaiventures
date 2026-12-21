<?php

declare(strict_types=1);

namespace OlaShai;

final class Validator
{
    public static function cleanString(mixed $value, int $maxLength = 500): string
    {
        if (!is_string($value)) {
            return '';
        }
        $cleaned = trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value) ?? '');
        if (mb_strlen($cleaned) > $maxLength) {
            $cleaned = mb_substr($cleaned, 0, $maxLength);
        }
        return $cleaned;
    }

    public static function isValidEmail(string $email): bool
    {
        return $email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
    }

    public static function isHoneypotTriggered(array $data): bool
    {
        $trap = $data['website'] ?? '';
        return is_string($trap) && trim($trap) !== '';
    }
}
