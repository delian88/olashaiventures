<?php

declare(strict_types=1);

require_once __DIR__ . '/../src/Cors.php';
require_once __DIR__ . '/../src/Response.php';
require_once __DIR__ . '/../src/Validator.php';
require_once __DIR__ . '/../src/Storage.php';
require_once __DIR__ . '/../src/SiteData.php';
require_once __DIR__ . '/../src/ThemeSettings.php';

use OlaShai\Cors;
use OlaShai\Response;
use OlaShai\SiteData;
use OlaShai\Storage;
use OlaShai\ThemeSettings;
use OlaShai\Validator;

Cors::apply();

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$uriPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$path = rtrim($uriPath, '/') ?: '/';

function readJsonBody(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') {
        return $_POST;
    }
    $decoded = json_decode($raw, true);
    if (!is_array($decoded)) {
        Response::error('Invalid JSON request payload.', 400);
    }
    return $decoded;
}

$storage = new Storage();

if ($method === 'GET') {
    match ($path) {
        '/', '/api', '/api/health' => Response::json([
            'ok' => true,
            'service' => 'Ola Shai Global Services Ltd PHP API',
            'timestamp' => gmdate('c'),
        ]),
        '/api/site-data' => Response::json([
            'ok' => true,
            'data' => SiteData::all(),
        ]),
        '/api/services' => Response::json([
            'ok' => true,
            'data' => SiteData::services(),
        ]),
        '/api/projects' => Response::json([
            'ok' => true,
            'data' => SiteData::projects(),
        ]),
        '/api/team' => Response::json([
            'ok' => true,
            'data' => SiteData::team(),
        ]),
        '/api/testimonials' => Response::json([
            'ok' => true,
            'data' => SiteData::testimonials(),
        ]),
        '/api/theme' => Response::json([
            'ok' => true,
            'data' => ThemeSettings::get($storage),
        ]),
        default => Response::error('Endpoint not found.', 404),
    };
}

if ($method === 'POST') {
    $body = readJsonBody();

    if (Validator::isHoneypotTriggered($body)) {
        Response::json([
            'ok' => true,
            'message' => 'Thank you. Your submission has been received.',
        ]);
    }

    if ($path === '/api/contact') {
        $name = Validator::cleanString($body['name'] ?? '', 120);
        $email = Validator::cleanString($body['email'] ?? '', 180);
        $subject = Validator::cleanString($body['subject'] ?? '', 200);
        $message = Validator::cleanString($body['message'] ?? '', 3000);

        $errors = [];
        if (mb_strlen($name) < 2) {
            $errors['name'] = 'Please enter your full name (at least 2 characters).';
        }
        if (!Validator::isValidEmail($email)) {
            $errors['email'] = 'Please enter a valid email address.';
        }
        if (mb_strlen($subject) < 2) {
            $errors['subject'] = 'Please enter a subject.';
        }
        if (mb_strlen($message) < 10) {
            $errors['message'] = 'Please enter a message (at least 10 characters).';
        }

        if ($errors !== []) {
            Response::error('Please correct the highlighted fields.', 422, $errors);
        }

        $saved = $storage->append('contacts', [
            'name' => $name,
            'email' => $email,
            'subject' => $subject,
            'message' => $message,
        ]);

        Response::json([
            'ok' => true,
            'message' => 'Thank you for reaching out! Our team will respond shortly.',
            'data' => ['id' => $saved['id']],
        ], 201);
    }

    if ($path === '/api/quote') {
        $name = Validator::cleanString($body['name'] ?? '', 120);
        $email = Validator::cleanString($body['email'] ?? '', 180);
        $phone = Validator::cleanString($body['phone'] ?? '', 40);
        $service = Validator::cleanString($body['service'] ?? '', 120);
        $details = Validator::cleanString($body['details'] ?? '', 3000);

        $errors = [];
        if (mb_strlen($name) < 2) {
            $errors['name'] = 'Please enter your name.';
        }
        if (!Validator::isValidEmail($email)) {
            $errors['email'] = 'Please enter a valid email address.';
        }
        if (mb_strlen($phone) < 7) {
            $errors['phone'] = 'Please enter a valid phone number.';
        }
        if ($service === '') {
            $errors['service'] = 'Please select a service.';
        }
        if (mb_strlen($details) < 10) {
            $errors['details'] = 'Please describe your project requirements (at least 10 characters).';
        }

        if ($errors !== []) {
            Response::error('Please correct the highlighted fields.', 422, $errors);
        }

        $saved = $storage->append('quotes', [
            'name' => $name,
            'email' => $email,
            'phone' => $phone,
            'service' => $service,
            'details' => $details,
        ]);

        Response::json([
            'ok' => true,
            'message' => 'Quote request submitted! We will contact you with an estimate.',
            'data' => ['id' => $saved['id']],
        ], 201);
    }

    if ($path === '/api/newsletter') {
        $email = strtolower(Validator::cleanString($body['email'] ?? '', 180));

        if (!Validator::isValidEmail($email)) {
            Response::error('Please enter a valid email address.', 422, [
                'email' => 'Please enter a valid email address.',
            ]);
        }

        $existing = $storage->all('newsletter');
        foreach ($existing as $entry) {
            if (isset($entry['email']) && strtolower((string) $entry['email']) === $email) {
                Response::json([
                    'ok' => true,
                    'message' => 'You are already subscribed to our newsletter.',
                ]);
            }
        }

        $storage->append('newsletter', ['email' => $email]);

        Response::json([
            'ok' => true,
            'message' => 'Thank you for subscribing to Ola Shai Global Services Ltd updates!',
        ], 201);
    }

    if ($path === '/api/admin/theme') {
        $expectedKey = getenv('ADMIN_SECRET') ?: 'olashai-admin-2026';
        $providedKey = $_SERVER['HTTP_X_ADMIN_KEY'] ?? (is_string($body['adminKey'] ?? null) ? $body['adminKey'] : '');

        if (!hash_equals($expectedKey, (string) $providedKey)) {
            Response::error('Invalid admin passcode.', 401);
        }

        $updated = ThemeSettings::save($storage, $body);
        Response::json([
            'ok' => true,
            'message' => 'Theme settings updated successfully.',
            'data' => $updated,
        ]);
    }

    Response::error('Endpoint not found.', 404);
}

Response::error('Method not allowed.', 405);
