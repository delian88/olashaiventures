<?php

declare(strict_types=1);

namespace OlaShai;

/**
 * Lightweight RFC-5321 SMTP client with STARTTLS (port 587) and AUTH LOGIN support.
 * Configured for Truehost/cPanel (das119.truehost.cloud:587 TLS) via environment variables.
 */
final class SmtpMailer
{
    public static function sendContactConfirmation(
        string $visitorEmail,
        string $visitorName,
        string $subject,
        string $message
    ): bool {
        $companyName = 'Ola Shai Global Services Ltd';
        $safeName = htmlspecialchars($visitorName, ENT_QUOTES, 'UTF-8');
        $safeSubject = htmlspecialchars($subject, ENT_QUOTES, 'UTF-8');
        $safeMessage = nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8'));

        $html = <<<HTML
<!DOCTYPE html>
<html>
<body style="font-family: Arial, sans-serif; color: #1e293b; line-height: 1.6; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: #071936; color: #ffffff; padding: 20px 24px; border-radius: 10px 10px 0 0;">
    <h2 style="margin: 0; font-size: 20px;">{$companyName}</h2>
    <p style="margin: 4px 0 0; font-size: 13px; color: #cbd5e1;">Electrical, Power &amp; Industrial Engineering Solutions</p>
  </div>
  <div style="border: 1px solid #e2e8f0; border-top: none; padding: 24px; border-radius: 0 0 10px 10px;">
    <p>Dear {$safeName},</p>
    <p>Thank you for contacting <strong>{$companyName}</strong>. We have received your message and our engineering support team will get back to you shortly.</p>
    <div style="background: #f8fafc; border-left: 4px solid #FF5E14; padding: 12px 16px; margin: 16px 0;">
      <p style="margin: 0 0 6px;"><strong>Subject:</strong> {$safeSubject}</p>
      <p style="margin: 0;"><strong>Your Message:</strong><br>{$safeMessage}</p>
    </div>
    <p style="font-size: 13px; color: #64748b;">
      Office: 11b Sapara Williams Close, Off Adeola Odeku, Victoria Island, Lagos<br>
      Phone: +234 903 974 2885 / +234 901 711 9044 | Website: https://olashai.com
    </p>
  </div>
</body>
</html>
HTML;

        $sentVisitor = self::send(
            $visitorEmail,
            "We received your message: {$subject} — {$companyName}",
            $html
        );

        // Notify company inbox as well
        $adminInbox = Env::get('MAIL_ADMIN_TO', Env::get('SMTP_USERNAME', 'info@olashai.com'));
        $adminHtml = <<<HTML
<p><strong>New Contact Form Submission</strong></p>
<p><strong>Name:</strong> {$safeName}<br>
<strong>Email:</strong> {$visitorEmail}<br>
<strong>Subject:</strong> {$safeSubject}</p>
<p><strong>Message:</strong><br>{$safeMessage}</p>
HTML;
        self::send($adminInbox, "[Website Contact] {$subject}", $adminHtml, $visitorEmail);

        return $sentVisitor;
    }

    public static function sendQuoteConfirmation(
        string $visitorEmail,
        string $visitorName,
        string $phone,
        string $service,
        string $details
    ): bool {
        $companyName = 'Ola Shai Global Services Ltd';
        $safeName = htmlspecialchars($visitorName, ENT_QUOTES, 'UTF-8');
        $safeService = htmlspecialchars($service, ENT_QUOTES, 'UTF-8');
        $safePhone = htmlspecialchars($phone, ENT_QUOTES, 'UTF-8');
        $safeDetails = nl2br(htmlspecialchars($details, ENT_QUOTES, 'UTF-8'));

        $html = <<<HTML
<!DOCTYPE html>
<html>
<body style="font-family: Arial, sans-serif; color: #1e293b; line-height: 1.6; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: #071936; color: #ffffff; padding: 20px 24px; border-radius: 10px 10px 0 0;">
    <h2 style="margin: 0; font-size: 20px;">{$companyName}</h2>
  </div>
  <div style="border: 1px solid #e2e8f0; border-top: none; padding: 24px; border-radius: 0 0 10px 10px;">
    <p>Dear {$safeName},</p>
    <p>Thank you for requesting a quote for <strong>{$safeService}</strong>. Our engineering team will review your requirements and contact you shortly.</p>
    <div style="background: #f8fafc; border-left: 4px solid #FF5E14; padding: 12px 16px; margin: 16px 0;">
      <p style="margin: 0 0 6px;"><strong>Service:</strong> {$safeService}</p>
      <p style="margin: 0 0 6px;"><strong>Phone:</strong> {$safePhone}</p>
      <p style="margin: 0;"><strong>Details:</strong><br>{$safeDetails}</p>
    </div>
  </div>
</body>
</html>
HTML;

        $sentVisitor = self::send(
            $visitorEmail,
            "Quote Request Received: {$service} — {$companyName}",
            $html
        );

        $adminInbox = Env::get('MAIL_ADMIN_TO', Env::get('SMTP_USERNAME', 'info@olashai.com'));
        $adminHtml = <<<HTML
<p><strong>New Quote Request</strong></p>
<p><strong>Name:</strong> {$safeName}<br>
<strong>Email:</strong> {$visitorEmail}<br>
<strong>Phone:</strong> {$safePhone}<br>
<strong>Service:</strong> {$safeService}</p>
<p><strong>Details:</strong><br>{$safeDetails}</p>
HTML;
        self::send($adminInbox, "[Quote Request] {$service} - {$visitorName}", $adminHtml, $visitorEmail);

        return $sentVisitor;
    }

    public static function send(
        string $to,
        string $subject,
        string $htmlBody,
        ?string $replyTo = null
    ): bool {
        $host = Env::get('SMTP_HOST', 'das119.truehost.cloud');
        $port = (int) Env::get('SMTP_PORT', '587');
        $encryption = strtolower(Env::get('SMTP_ENCRYPTION', 'tls'));
        $username = Env::get('SMTP_USERNAME', 'info@olashai.com');
        $password = Env::get('SMTP_PASSWORD', '');
        $fromAddress = Env::get('MAIL_FROM_ADDRESS', $username ?: 'info@olashai.com');
        $fromName = Env::get('MAIL_FROM_NAME', 'Ola Shai Global Services Ltd');

        $cleanTo = str_replace(["\r", "\n"], '', trim($to));
        $cleanSubject = str_replace(["\r", "\n"], '', trim($subject));
        $cleanFrom = str_replace(["\r", "\n"], '', trim($fromAddress));
        $cleanReplyTo = $replyTo ? str_replace(["\r", "\n"], '', trim($replyTo)) : $cleanFrom;

        if ($cleanTo === '' || !filter_var($cleanTo, FILTER_VALIDATE_EMAIL)) {
            return false;
        }

        // If SMTP password is not configured yet, fall back to native PHP mail()
        if ($password === '' || $password === 'YOUR_EMAIL_PASSWORD_HERE') {
            $headers = [
                'MIME-Version: 1.0',
                'Content-Type: text/html; charset=UTF-8',
                "From: {$fromName} <{$cleanFrom}>",
                "Reply-To: {$cleanReplyTo}",
            ];
            return @mail($cleanTo, $cleanSubject, $htmlBody, implode("\r\n", $headers));
        }

        try {
            $remote = ($encryption === 'ssl' ? 'ssl://' : 'tcp://') . $host . ':' . $port;
            $context = stream_context_create([
                'ssl' => [
                    'verify_peer' => true,
                    'verify_peer_name' => true,
                    'allow_self_signed' => true,
                ],
            ]);

            $socket = @stream_socket_client($remote, $errno, $errstr, 12, STREAM_CLIENT_CONNECT, $context);
            if (!is_resource($socket)) {
                return false;
            }
            stream_set_timeout($socket, 12);

            self::expect($socket, [220]);
            self::command($socket, 'EHLO olashai.com', [250]);

            if ($encryption === 'tls') {
                self::command($socket, 'STARTTLS', [220]);
                $cryptoOk = stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
                if ($cryptoOk !== true) {
                    fclose($socket);
                    return false;
                }
                self::command($socket, 'EHLO olashai.com', [250]);
            }

            self::command($socket, 'AUTH LOGIN', [334]);
            self::command($socket, base64_encode($username), [334]);
            self::command($socket, base64_encode($password), [235]);

            self::command($socket, "MAIL FROM:<{$cleanFrom}>", [250]);
            self::command($socket, "RCPT TO:<{$cleanTo}>", [250, 251]);
            self::command($socket, 'DATA', [354]);

            $encodedSubject = '=?UTF-8?B?' . base64_encode($cleanSubject) . '?=';
            $headers = [
                'Date: ' . gmdate('r'),
                "From: {$fromName} <{$cleanFrom}>",
                "To: <{$cleanTo}>",
                "Reply-To: <{$cleanReplyTo}>",
                "Subject: {$encodedSubject}",
                'MIME-Version: 1.0',
                'Content-Type: text/html; charset=UTF-8',
                'Content-Transfer-Encoding: base64',
            ];

            $payload = implode("\r\n", $headers) . "\r\n\r\n" . chunk_split(base64_encode($htmlBody));
            fwrite($socket, $payload . "\r\n.\r\n");
            self::expect($socket, [250]);

            self::command($socket, 'QUIT', [221, 250]);
            fclose($socket);
            return true;
        } catch (\Throwable) {
            return false;
        }
    }

    private static function command($socket, string $cmd, array $expectedCodes): void
    {
        fwrite($socket, $cmd . "\r\n");
        self::expect($socket, $expectedCodes);
    }

    private static function expect($socket, array $expectedCodes): void
    {
        $response = '';
        while (($line = fgets($socket, 515)) !== false) {
            $response .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') {
                break;
            }
        }
        $code = (int) substr($response, 0, 3);
        if (!in_array($code, $expectedCodes, true)) {
            throw new \RuntimeException("SMTP unexpected response ({$code}): {$response}");
        }
    }
}
