<?php
/**
 * EKOSTROJ s.r.o. – spracovanie kontaktného formulára
 * Na hostingu (exohosting.sk) odosiela e-mail cez PHP mail().
 */
declare(strict_types=1);

const RECIPIENT  = 'info@ekostroj.sk';
// Odosielateľ musí byť z vlastnej domény, inak e-mail môže skončiť v spame.
const FROM_EMAIL = 'web@ekostroj.sk';
const FROM_NAME  = 'Web EKOSTROJ';
const MIN_SECONDS_BETWEEN = 30;

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond(int $code, array $data): void {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

$isAjax = ($_SERVER['HTTP_X_REQUESTED_WITH'] ?? '') === 'fetch';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'Nepovolená metóda.']);
}

// Honeypot – boty vyplnia skryté pole
if (!empty($_POST['website'])) {
    respond(200, ['ok' => true]);
}

// Jednoduchý limit odoslaní na reláciu
session_start();
if (isset($_SESSION['last_send']) && time() - (int)$_SESSION['last_send'] < MIN_SECONDS_BETWEEN) {
    respond(429, ['ok' => false, 'error' => 'Správu ste práve odoslali, skúste to o chvíľu.']);
}

function field(string $key, int $max): string {
    $v = trim((string)($_POST[$key] ?? ''));
    $v = str_replace("\0", '', $v);
    return mb_substr($v, 0, $max, 'UTF-8');
}
function oneLine(string $v): string {
    return trim(preg_replace('/[\r\n]+/', ' ', $v));
}

$name    = oneLine(field('name', 80));
$phone   = oneLine(field('phone', 20));
$email   = oneLine(field('email', 120));
$service = oneLine(field('service', 80));
$message = field('message', 3000);
$gdpr    = ($_POST['gdpr'] ?? '') === '1';

$errors = [];
if (mb_strlen($name, 'UTF-8') < 2)                     $errors[] = 'meno';
if (!preg_match('/^[+0-9 ()\-]{9,20}$/', $phone))       $errors[] = 'telefón';
if (!filter_var($email, FILTER_VALIDATE_EMAIL))         $errors[] = 'e-mail';
if (mb_strlen($message, 'UTF-8') < 10)                  $errors[] = 'správa';
if (!$gdpr)                                             $errors[] = 'súhlas';

if ($errors) {
    respond(422, ['ok' => false, 'error' => 'Skontrolujte polia: ' . implode(', ', $errors) . '.']);
}

$subject = 'Dopyt z webu' . ($service !== '' ? ' – ' . $service : '') . ' – ' . $name;
$body = "Nový dopyt z webu www.ekostroj.sk\n"
      . str_repeat('-', 40) . "\n"
      . "Meno:    $name\n"
      . "Telefón: $phone\n"
      . "E-mail:  $email\n"
      . "Služba:  " . ($service !== '' ? $service : '-') . "\n"
      . str_repeat('-', 40) . "\n\n"
      . $message . "\n\n"
      . str_repeat('-', 40) . "\n"
      . 'Odoslané: ' . date('d.m.Y H:i') . "\n";

$encSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$encFrom    = '=?UTF-8?B?' . base64_encode(FROM_NAME) . '?=';
$headers = [
    'From: ' . $encFrom . ' <' . FROM_EMAIL . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'X-Mailer: PHP/' . PHP_VERSION,
];

$sent = @mail(RECIPIENT, $encSubject, $body, implode("\r\n", $headers), '-f' . FROM_EMAIL);

if (!$sent) {
    respond(500, ['ok' => false, 'error' => 'Server nedokázal odoslať e-mail.']);
}

$_SESSION['last_send'] = time();

if (!$isAjax) {
    header('Content-Type: text/html; charset=utf-8');
    header('Location: /?odoslane=1#kontakt', true, 303);
    exit;
}
respond(200, ['ok' => true]);
