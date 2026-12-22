<?php

declare(strict_types=1);

require_once __DIR__ . '/../src/Env.php';
require_once __DIR__ . '/../src/Cors.php';
require_once __DIR__ . '/../src/Response.php';
require_once __DIR__ . '/../src/Validator.php';
require_once __DIR__ . '/../src/Storage.php';
require_once __DIR__ . '/../src/SiteData.php';
require_once __DIR__ . '/../src/ThemeSettings.php';
require_once __DIR__ . '/../src/Database.php';
require_once __DIR__ . '/../src/Auth.php';
require_once __DIR__ . '/../src/CmsRepository.php';
require_once __DIR__ . '/../src/SmtpMailer.php';

use OlaShai\Auth;
use OlaShai\CmsRepository;
use OlaShai\Cors;
use OlaShai\Database;
use OlaShai\Env;
use OlaShai\Response;
use OlaShai\SmtpMailer;
use OlaShai\Validator;

Env::load();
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

try {
    $pdo = Database::connection();
} catch (\Throwable $e) {
    Response::error('Database connection failed: ' . $e->getMessage(), 500);
}

if ($method === 'GET') {
    match ($path) {
        '/', '/api', '/api/health' => Response::json([
            'ok' => true,
            'service' => 'Ola Shai Global Services Ltd PHP API',
            'database' => Database::driver(),
            'timestamp' => gmdate('c'),
        ]),
        '/api/site-data' => Response::json([
            'ok' => true,
            'data' => CmsRepository::getAllSiteData($pdo),
        ]),
        '/api/services' => Response::json([
            'ok' => true,
            'data' => CmsRepository::getServices($pdo),
        ]),
        '/api/projects' => Response::json([
            'ok' => true,
            'data' => CmsRepository::getProjects($pdo),
        ]),
        '/api/team' => Response::json([
            'ok' => true,
            'data' => CmsRepository::getTeam($pdo),
        ]),
        '/api/testimonials' => Response::json([
            'ok' => true,
            'data' => CmsRepository::getTestimonials($pdo),
        ]),
        '/api/theme' => Response::json([
            'ok' => true,
            'data' => CmsRepository::getThemeSettings($pdo),
        ]),
        '/api/admin/me' => (function () use ($pdo) {
            $admin = Auth::requireAdmin($pdo);
            Response::json([
                'ok' => true,
                'admin' => [
                    'id' => $admin['id'],
                    'email' => $admin['email'],
                    'name' => $admin['name'],
                ],
            ]);
        })(),
        '/api/admin/dashboard' => (function () use ($pdo) {
            $admin = Auth::requireAdmin($pdo);
            Response::json([
                'ok' => true,
                'data' => [
                    'admin' => [
                        'id' => $admin['id'],
                        'email' => $admin['email'],
                        'name' => $admin['name'],
                    ],
                    'siteData' => CmsRepository::getAllSiteData($pdo),
                    'theme' => CmsRepository::getThemeSettings($pdo),
                    'inbox' => CmsRepository::getInbox($pdo),
                    'analytics' => CmsRepository::getAnalytics($pdo),
                ],
            ]);
        })(),
        '/api/admin/analytics' => (function () use ($pdo) {
            Auth::requireAdmin($pdo);
            Response::json([
                'ok' => true,
                'data' => CmsRepository::getAnalytics($pdo),
            ]);
        })(),
        default => Response::error('Endpoint not found.', 404),
    };
}

if ($method === 'POST' || $method === 'PUT') {
    $body = readJsonBody();

    // Public visitor page-view tracking
    if ($path === '/api/analytics/track') {
        $trackPath = Validator::cleanString($body['path'] ?? '/', 200);
        $referrer = Validator::cleanString($body['referrer'] ?? '', 255);
        $ua = (string) ($_SERVER['HTTP_USER_AGENT'] ?? '');
        $ip = (string) ($_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
        CmsRepository::recordPageView($pdo, $trackPath, $referrer, $ua, $ip);
        Response::json(['ok' => true]);
    }

    // Admin authentication endpoints
    if ($path === '/api/admin/login') {
        $email = Validator::cleanString($body['email'] ?? '', 180);
        $password = is_string($body['password'] ?? null) ? $body['password'] : '';

        if ($email === '' || $password === '') {
            Response::error('Email and password are required.', 422);
        }

        $session = Auth::login($pdo, $email, $password);
        if ($session === null) {
            Response::error('Invalid admin email or password.', 401);
        }

        Response::json([
            'ok' => true,
            'message' => 'Signed in successfully.',
            'data' => $session,
        ]);
    }

    if ($path === '/api/admin/logout') {
        Auth::logout($pdo, Auth::extractBearerToken());
        Response::json(['ok' => true, 'message' => 'Signed out.']);
    }

    // Admin CMS section update: POST/PUT /api/admin/section/<section>
    if (preg_match('#^/api/admin/section/([a-zA-Z]+)$#', $path, $matches)) {
        Auth::requireAdmin($pdo);
        $section = $matches[1];
        $payload = $body['data'] ?? $body;

        try {
            $updated = CmsRepository::updateSection($pdo, $section, $payload);
        } catch (\InvalidArgumentException $e) {
            Response::error($e->getMessage(), 422);
        }

        Response::json([
            'ok' => true,
            'message' => ucfirst($section) . ' section updated successfully.',
            'data' => $updated,
        ]);
    }

    // Admin theme update
    if ($path === '/api/admin/theme') {
        Auth::requireAdmin($pdo);
        $updated = CmsRepository::saveThemeSettings($pdo, $body);
        Response::json([
            'ok' => true,
            'message' => 'Theme settings updated successfully.',
            'data' => $updated,
        ]);
    }

    // Public form submissions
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

        $confirmationSent = SmtpMailer::sendContactConfirmation($email, $name, $subject, $message);

        $stmt = $pdo->prepare(
            'INSERT INTO contact_messages (name, email, subject, message, confirmation_sent)
             VALUES (:name, :email, :subject, :message, :confirmation_sent)'
        );
        $stmt->execute([
            ':name' => $name,
            ':email' => $email,
            ':subject' => $subject,
            ':message' => $message,
            ':confirmation_sent' => $confirmationSent ? 1 : 0,
        ]);

        Response::json([
            'ok' => true,
            'message' => $confirmationSent
                ? 'Thank you for reaching out! A confirmation email has been sent to your inbox.'
                : 'Thank you for reaching out! Your message has been saved and our team will respond shortly.',
            'data' => [
                'id' => (int) $pdo->lastInsertId(),
                'emailConfirmationSent' => $confirmationSent,
            ],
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

        $confirmationSent = SmtpMailer::sendQuoteConfirmation($email, $name, $phone, $service, $details);

        $stmt = $pdo->prepare(
            'INSERT INTO quote_requests (name, email, phone, service, details, confirmation_sent)
             VALUES (:name, :email, :phone, :service, :details, :confirmation_sent)'
        );
        $stmt->execute([
            ':name' => $name,
            ':email' => $email,
            ':phone' => $phone,
            ':service' => $service,
            ':details' => $details,
            ':confirmation_sent' => $confirmationSent ? 1 : 0,
        ]);

        Response::json([
            'ok' => true,
            'message' => $confirmationSent
                ? 'Quote request submitted! A confirmation email has been sent to your inbox.'
                : 'Quote request submitted! We will contact you with an estimate.',
            'data' => [
                'id' => (int) $pdo->lastInsertId(),
                'emailConfirmationSent' => $confirmationSent,
            ],
        ], 201);
    }

    if ($path === '/api/newsletter') {
        $email = strtolower(Validator::cleanString($body['email'] ?? '', 180));

        if (!Validator::isValidEmail($email)) {
            Response::error('Please enter a valid email address.', 422, [
                'email' => 'Please enter a valid email address.',
            ]);
        }

        $check = $pdo->prepare('SELECT COUNT(*) FROM newsletter_subscribers WHERE LOWER(email) = LOWER(:email)');
        $check->execute([':email' => $email]);
        if ((int) $check->fetchColumn() > 0) {
            Response::json([
                'ok' => true,
                'message' => 'You are already subscribed to our newsletter.',
            ]);
        }

        $ins = $pdo->prepare('INSERT INTO newsletter_subscribers (email) VALUES (:email)');
        $ins->execute([':email' => $email]);

        Response::json([
            'ok' => true,
            'message' => 'Thank you for subscribing to Ola Shai Global Services Ltd updates!',
        ], 201);
    }

    Response::error('Endpoint not found.', 404);
}

Response::error('Method not allowed.', 405);
