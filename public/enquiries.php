<?php
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

function clean_input($key, $max = 500) {
    $val = isset($_POST[$key]) ? trim((string)$_POST[$key]) : '';
    $val = strip_tags($val);
    return mb_substr($val, 0, $max, 'UTF-8');
}

// Honeypot check
$honeypot = clean_input('website', 100);
if ($honeypot !== '') {
    echo json_encode(['ok' => true, 'referenceId' => 'WLX-RECEIVED']);
    exit;
}

$name = clean_input('name', 120);
$phone = clean_input('phone', 30);
$location = clean_input('location', 120);
$propertyType = clean_input('propertyType', 100);
$service = clean_input('service', 160);
$area = clean_input('area', 120);
$budgetRange = clean_input('budgetRange', 120);
$requirements = clean_input('requirements', 1500);

if (mb_strlen($name, 'UTF-8') < 2) {
    http_response_code(400);
    echo json_encode(['error' => 'Please enter your name.']);
    exit;
}

$digits = preg_replace('/\D/', '', $phone);
if (strlen($digits) < 10) {
    http_response_code(400);
    echo json_encode(['error' => 'Please enter a valid 10-digit phone or WhatsApp number.']);
    exit;
}

if ($location === '' || $service === '' || $area === '') {
    http_response_code(400);
    echo json_encode(['error' => 'Please complete all required fields.']);
    exit;
}

$referenceId = 'WLX-' . strtoupper(base_convert((string)time(), 10, 36));
$record = [
    'referenceId' => $referenceId,
    'createdAt' => gmdate('c'),
    'name' => $name,
    'phone' => $phone,
    'location' => $location,
    'propertyType' => $propertyType,
    'service' => $service,
    'area' => $area,
    'budgetRange' => $budgetRange !== '' ? $budgetRange : 'Not specified',
    'requirements' => $requirements,
];

// Save to a protected private folder one level above public_html if writable, else local .enquiries.ndjson
$logDir = dirname(__DIR__) . '/wallnexa_enquiries';
if (!is_dir($logDir)) {
    @mkdir($logDir, 0750, true);
}
$logFile = is_writable($logDir) ? $logDir . '/enquiries.ndjson' : __DIR__ . '/.enquiries.ndjson';
@file_put_contents($logFile, json_encode($record) . "\n", FILE_APPEND | LOCK_EX);

// Send email notification to Wallnexa
$to = 'mail@wallnexa.in';
$subject = "New Wallnexa Enquiry [$referenceId] - $service ($location)";
$body = "Reference: $referenceId\n"
      . "Name: $name\n"
      . "Phone/WhatsApp: $phone\n"
      . "City/District: $location\n"
      . "Property Type: $propertyType\n"
      . "Service: $service\n"
      . "Approx Area: $area\n"
      . "Budget Range: " . $record['budgetRange'] . "\n"
      . "Requirements:\n$requirements\n";
$headers = "From: Wallnexa Website <no-reply@thewallnexa.in>\r\n"
         . "Reply-To: mail@wallnexa.in\r\n"
         . "Content-Type: text/plain; charset=UTF-8\r\n";

@mail($to, $subject, $body, $headers);

echo json_encode([
    'ok' => true,
    'referenceId' => $referenceId,
]);
