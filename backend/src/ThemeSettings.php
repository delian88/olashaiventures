<?php

declare(strict_types=1);

namespace OlaShai;

final class ThemeSettings
{
    public const VALID_THEMES = ['default', 'christmas', 'newyear', 'christmas_newyear'];

    public static function defaults(): array
    {
        return [
            'enabled' => true,
            'activeTheme' => 'christmas_newyear',
            'showEffects' => true,
            'bannerText' => 'Season’s Greetings! Merry Christmas & Happy New Year from Ola Shai Global Services Ltd.',
            'updated_at' => gmdate('c'),
        ];
    }

    public static function get(Storage $storage): array
    {
        $saved = $storage->readObject('theme_settings');
        if ($saved === null) {
            return self::defaults();
        }
        return array_merge(self::defaults(), $saved);
    }

    public static function save(Storage $storage, array $input): array
    {
        $current = self::get($storage);
        $enabled = array_key_exists('enabled', $input) ? (bool) $input['enabled'] : $current['enabled'];
        $activeTheme = is_string($input['activeTheme'] ?? null) && in_array($input['activeTheme'], self::VALID_THEMES, true)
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

        $storage->writeObject('theme_settings', $next);
        return $next;
    }
}
