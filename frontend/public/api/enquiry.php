<?php
// POST /api/enquiry.php: saves one consultation enquiry, then returns the contact links to reveal.
//
// Order matters: the enquiry is written to disk first. Only then does the response say saved:true and
// carry the phone and chat links, so neither appears in the page source or after a failed attempt.
//
// Settings come from api/config.php, which the build writes from data/site.config.json:
//   CONTACT_PHONE, WHATSAPP_NUMBER, ENQUIRY_RECIPIENT_EMAIL
//
// Enquiries are appended to 2bhk-enquiries/enquiries.csv next to public_html, i.e. outside the web
// root, where no URL can reach it and a deploy does not overwrite it.
declare(strict_types=1);

const MAX_BODY_BYTES = 20000;
const RATE_WINDOW = 900;       // seconds
const RATE_PER_VISITOR = 5;    // enquiries per visitor in that window
const RATE_PER_CONNECTION = 30; // ceiling per connecting address, so a forged X-Forwarded-For cannot bypass the limit
const STUDIO_EMAIL = 'hello@2bhkinteriors.in';
const COLUMNS = ['received_at', 'name', 'email', 'phone', 'city', 'homeType', 'timing', 'budget', 'message', 'formPage', 'landingPage', 'referrer'];

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function fail(int $status, string $message): never
{
    respond($status, ['success' => false, 'saved' => false, 'message' => $message]);
}

// Trimmed text without control characters (line breaks kept only where asked for), or null if too long.
function clean(mixed $value, int $max, bool $multiline = false): ?string
{
    if (!is_string($value)) {
        return '';
    }
    $value = str_replace(["\r\n", "\r"], "\n", $value);
    $value = preg_replace($multiline ? '/[^\P{Cc}\n]/u' : '/\p{Cc}+/u', $multiline ? '' : ' ', $value);
    $value = trim((string) $value);
    return preg_match('/^.{0,' . $max . '}$/us', $value) === 1 ? $value : null;
}

// Stops a spreadsheet from running a submitted value as a formula.
function csv_safe(string $value): string
{
    return preg_match('/^[=+\-@\t]/', $value) === 1 ? "'" . $value : $value;
}

// Counts this attempt and says whether the sender is over the limit. Addresses are stored hashed.
function over_limit(string $file): bool
{
    $connection = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $hops = array_map('trim', explode(',', $_SERVER['HTTP_X_FORWARDED_FOR'] ?? ''));
    $limits = [
        hash('sha256', 'c|' . $connection) => RATE_PER_CONNECTION,
        hash('sha256', 'v|' . $connection . '|' . end($hops)) => RATE_PER_VISITOR,
    ];
    $handle = fopen($file, 'c+');
    if ($handle === false || !flock($handle, LOCK_EX)) {
        return false; // saving the enquiry matters more than counting it
    }
    $since = time() - RATE_WINDOW;
    $log = json_decode((string) stream_get_contents($handle), true);
    $recent = fn ($times) => array_values(array_filter((array) $times, fn ($t) => $t > $since));
    $log = array_filter(array_map($recent, is_array($log) ? $log : []));
    $over = false;
    foreach ($limits as $key => $max) {
        $over = $over || count($log[$key] ?? []) >= $max;
    }
    if (!$over) {
        foreach (array_keys($limits) as $key) {
            $log[$key][] = time();
        }
    }
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, json_encode($log));
    fclose($handle);
    return $over;
}

function save(string $file, array $row): bool
{
    $handle = fopen($file, 'ab');
    if ($handle === false) {
        return false;
    }
    chmod($file, 0600);
    $ok = flock($handle, LOCK_EX);
    if ($ok && fstat($handle)['size'] === 0) {
        $ok = fputcsv($handle, COLUMNS, ',', '"', '') !== false;
    }
    $ok = $ok && fputcsv($handle, array_map('csv_safe', $row), ',', '"', '') !== false && fflush($handle);
    return fclose($handle) && $ok;
}

function notify(string $to, array $lead): void
{
    if (filter_var($to, FILTER_VALIDATE_EMAIL) === false) {
        return;
    }
    $lines = [];
    foreach ($lead as $key => $value) {
        $lines[] = $key . ': ' . ($value === '' ? '-' : $value);
    }
    $sent = mail(
        $to,
        '=?UTF-8?B?' . base64_encode('New consultation request: ' . $lead['name']) . '?=',
        chunk_split(base64_encode(implode("\n", $lines))),
        [
            'From' => '2BHK Interiors website <' . STUDIO_EMAIL . '>',
            'Reply-To' => $lead['email'],
            'MIME-Version' => '1.0',
            'Content-Type' => 'text/plain; charset=UTF-8',
            'Content-Transfer-Encoding' => 'base64',
        ]
    );
    if (!$sent) {
        error_log('enquiry.php: enquiry saved, but the notification email was not accepted');
    }
}

// The links shown after a saved enquiry. A blank or malformed number gives null, so nothing is shown.
function contact_links(array $config): array
{
    $digits = fn (string $key) => preg_replace('/\D/', '', (string) ($config[$key] ?? ''));
    $valid = fn (string $key, int $min) => preg_match('/^[+\d][\d ()-]*$/', trim((string) ($config[$key] ?? ''))) === 1
        && strlen($digits($key)) >= $min && strlen($digits($key)) <= 15;
    $phone = trim((string) ($config['CONTACT_PHONE'] ?? ''));
    return [
        'phone' => $valid('CONTACT_PHONE', 10)
            ? ['label' => 'Call ' . $phone, 'href' => 'tel:' . ($phone[0] === '+' ? '+' : '') . $digits('CONTACT_PHONE')]
            : null,
        'whatsapp' => $valid('WHATSAPP_NUMBER', 11) // wa.me needs the country code
            ? ['label' => 'Continue on WhatsApp', 'href' => 'https://wa.me/' . $digits('WHATSAPP_NUMBER')]
            : null,
    ];
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    fail(405, 'Use the consultation form to send a request.');
}
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$originHost = parse_url($origin, PHP_URL_HOST) . (parse_url($origin, PHP_URL_PORT) ? ':' . parse_url($origin, PHP_URL_PORT) : '');
if ($origin !== '' && strcasecmp($originHost, $_SERVER['HTTP_HOST'] ?? '') !== 0) {
    fail(403, 'This form can only be sent from our website.');
}

$raw = (string) file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
if (strlen($raw) > MAX_BODY_BYTES) {
    fail(413, 'Your message is too long. Please shorten it and try again.');
}
$input = json_decode($raw, true);
if (!is_array($input)) {
    fail(400, 'The form could not be read. Please try again.');
}

// Honeypot: people never see this field. Bots get a normal-looking reply, but nothing is saved.
if (clean($input['website'] ?? '', 500) !== '') {
    respond(200, ['success' => true, 'saved' => false]);
}

$required = ['name' => 100, 'email' => 254, 'phone' => 25, 'city' => 120, 'homeType' => 80, 'timing' => 80];
$labels = ['name' => 'name', 'email' => 'email address', 'phone' => 'phone number', 'city' => 'city or locality', 'homeType' => 'home type', 'timing' => 'where you are with the home', 'budget' => 'budget', 'message' => 'project notes'];
$lead = [];
$invalid = [];
foreach ($required as $key => $max) {
    $lead[$key] = clean($input[$key] ?? '', $max);
    if ($lead[$key] === null || $lead[$key] === '') {
        $invalid[] = $key;
    }
}
$lead['budget'] = clean($input['budget'] ?? '', 80);
$lead['message'] = clean($input['message'] ?? '', 3000, true);
foreach (['budget', 'message'] as $key) {
    if ($lead[$key] === null) {
        $invalid[] = $key;
    }
}
if (!in_array('email', $invalid, true) && filter_var($lead['email'], FILTER_VALIDATE_EMAIL) === false) {
    $invalid[] = 'email';
}
$phoneDigits = strlen(preg_replace('/\D/', '', (string) $lead['phone']));
if (!in_array('phone', $invalid, true) && (preg_match('/^[+\d][\d ().-]*$/', $lead['phone']) !== 1 || $phoneDigits < 7 || $phoneDigits > 15)) {
    $invalid[] = 'phone';
}
if ($invalid !== []) {
    fail(422, 'Please check: ' . implode(', ', array_map(fn ($key) => $labels[$key], $invalid)) . '.');
}
// Where the visitor came from: useful, but never a reason to reject an enquiry.
foreach (['formPage', 'landingPage', 'referrer'] as $key) {
    $lead[$key] = clean($input[$key] ?? '', 300) ?? '';
}

$notSaved = 'Your request could not be saved. Please try again, or email us at ' . STUDIO_EMAIL . '.';
$directory = dirname(rtrim((string) $_SERVER['DOCUMENT_ROOT'], '/')) . '/2bhk-enquiries';
if (!is_dir($directory) && !mkdir($directory, 0700, true) && !is_dir($directory)) {
    error_log('enquiry.php: cannot create ' . $directory);
    fail(500, $notSaved);
}
if (over_limit($directory . '/rate-limit.json')) {
    header('Retry-After: ' . RATE_WINDOW);
    fail(429, 'You have already sent several requests. Please try again in 15 minutes, or email us at ' . STUDIO_EMAIL . '.');
}
if (!save($directory . '/enquiries.csv', ['received_at' => gmdate('Y-m-d H:i:s') . ' UTC'] + $lead)) {
    error_log('enquiry.php: cannot write to ' . $directory . '/enquiries.csv');
    fail(500, $notSaved);
}

$configFile = __DIR__ . '/config.php';
$config = is_file($configFile) ? (array) require $configFile : [];
notify(trim((string) ($config['ENQUIRY_RECIPIENT_EMAIL'] ?? '')), $lead);

respond(200, ['success' => true, 'saved' => true, 'contact' => contact_links($config)]);
