<?php

declare(strict_types=1);

namespace OlaShai;

final class Storage
{
    private string $storageDir;

    public function __construct(?string $storageDir = null)
    {
        $this->storageDir = $storageDir ?? dirname(__DIR__) . DIRECTORY_SEPARATOR . 'storage';
        if (!is_dir($this->storageDir)) {
            mkdir($this->storageDir, 0755, true);
        }
    }

    public function all(string $collection): array
    {
        $file = $this->filePath($collection);
        if (!is_file($file)) {
            return [];
        }
        $raw = file_get_contents($file);
        if ($raw === false || trim($raw) === '') {
            return [];
        }
        $decoded = json_decode($raw, true);
        return is_array($decoded) ? $decoded : [];
    }

    public function append(string $collection, array $record): array
    {
        $file = $this->filePath($collection);
        $handle = fopen($file, 'c+');
        if ($handle === false) {
            throw new \RuntimeException('Unable to open storage file.');
        }

        try {
            if (!flock($handle, LOCK_EX)) {
                throw new \RuntimeException('Unable to lock storage file.');
            }

            $size = filesize($file);
            $raw = $size > 0 ? fread($handle, $size) : '';
            $items = is_string($raw) && trim($raw) !== '' ? json_decode($raw, true) : [];
            if (!is_array($items)) {
                $items = [];
            }

            $record['id'] = bin2hex(random_bytes(8));
            $record['created_at'] = gmdate('c');
            $items[] = $record;

            ftruncate($handle, 0);
            rewind($handle);
            fwrite($handle, json_encode($items, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
            fflush($handle);
            flock($handle, LOCK_UN);

            return $record;
        } finally {
            fclose($handle);
        }
    }

    public function readObject(string $name): ?array
    {
        $file = $this->filePath($name);
        if (!is_file($file)) {
            return null;
        }
        $raw = file_get_contents($file);
        if ($raw === false || trim($raw) === '') {
            return null;
        }
        $decoded = json_decode($raw, true);
        return is_array($decoded) ? $decoded : null;
    }

    public function writeObject(string $name, array $data): void
    {
        $file = $this->filePath($name);
        $handle = fopen($file, 'c+');
        if ($handle === false) {
            throw new \RuntimeException('Unable to open storage file.');
        }

        try {
            if (!flock($handle, LOCK_EX)) {
                throw new \RuntimeException('Unable to lock storage file.');
            }
            ftruncate($handle, 0);
            rewind($handle);
            fwrite($handle, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
            fflush($handle);
            flock($handle, LOCK_UN);
        } finally {
            fclose($handle);
        }
    }

    private function filePath(string $collection): string
    {
        $safe = preg_replace('/[^a-z0-9_-]/i', '', $collection) ?: 'data';
        return $this->storageDir . DIRECTORY_SEPARATOR . $safe . '.json';
    }
}
