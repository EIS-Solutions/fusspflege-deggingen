<?php
// Wichtig: Diese Datei muss auf einem Server mit PHP-Unterstützung und Mail-Funktionalität laufen.

header('Content-Type: application/json');

// 1. Konfiguration
$receiving_email = 'info@fusspflege-deggingen.de'; // *** HIER DEINE E-MAIL-ADRESSE EINTRAGEN ***
$subject = 'Neue Kontaktanfrage von der Webseite';

// 2. Sicherheits- und Validierungs-Checks
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode(['success' => false, 'message' => 'Ungültige Anfrage-Methode.']);
    exit;
}

$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$message = trim($_POST['message'] ?? '');

if (empty($name) || empty($email) || empty($message)) {
    echo json_encode(['success' => false, 'message' => 'Bitte füllen Sie alle Felder aus.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Ungültige E-Mail-Adresse.']);
    exit;
}

// 3. E-Mail-Zusammenstellung
$email_content = "Name: $name\n";
$email_content .= "E-Mail: $email\n\n";
$email_content .= "Nachricht:\n$message\n";

// E-Mail-Header für ordnungsgemäßen Empfang
$email_headers = "From: " . $name . " <" . $email . ">\r\n";
$email_headers .= "Reply-To: " . $email . "\r\n";
$email_headers .= "X-Mailer: PHP/" . phpversion();

// 4. E-Mail senden
if (mail($receiving_email, $subject, $email_content, $email_headers)) {
    // Optional: Auto-Responder an den Absender
    // $auto_reply_subject = "Ihre Anfrage bei Birgit's Hand und Fußpflege";
    // $auto_reply_message = "Vielen Dank für Ihre Nachricht. Ich werde mich so schnell wie möglich bei Ihnen melden.\n\nIhr Team von Birgit's Hand und Fußpflege.";
    // mail($email, $auto_reply_subject, $auto_reply_message, "From: Birgit's Fußpflege <$receiving_email>");
    
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'message' => 'Die E-Mail konnte vom Server nicht gesendet werden.']);
}

?>
