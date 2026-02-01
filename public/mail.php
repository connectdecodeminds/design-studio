<?php
/**
 * PHPMailer is required for SMTP in PHP.
 * 1. Download PHPMailer from: https://github.com/PHPMailer/PHPMailer
 * 2. Copy the 'src' folder into your project and rename it to 'PHPMailer'
 * 3. Make sure the structure is: /mail.php and /PHPMailer/ (containing Exception.php, PHPMailer.php, SMTP.php)
 */

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\SMTP;

require 'PHPMailer/Exception.php';
require 'PHPMailer/PHPMailer.php';
require 'PHPMailer/SMTP.php';

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    if (!$data) {
        echo json_encode(["success" => false, "message" => "No data received"]);
        exit;
    }

    $mail = new PHPMailer(true);

    try {
        // --- SMTP Server Settings ---
        $mail->isSMTP();
        $mail->Host       = 'mail.decodeminds.in';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'connect@decodeminds.in';
        $mail->Password   = 'connectK@108'; // Move this to a secure config in production
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS; // For Port 465
        $mail->Port       = 465;

        // --- Recipients ---
        $mail->setFrom('connect@decodeminds.in', 'Decode Minds');
        $mail->addAddress('connect@decodeminds.in');
        $mail->addAddress('connectdecodeminds@gmail.com');
        $mail->addReplyTo('connect@decodeminds.in', 'Decode Minds');

        // --- Content ---
        $mail->isHTML(true);
        $mail->Subject = "New Discovery Call Request: " . ($data['fullName'] ?: 'Client');
        
        $messageBody = '
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; padding: 25px; color: #374151;">
            <h2 style="color: #2A9D8F; margin-top: 0; border-bottom: 2px solid #2A9D8F; padding-bottom: 10px;">New Discovery Call Request</h2>
            <p style="font-size: 14px; color: #6b7280;">Received on: ' . date('Y-m-d H:i:s') . '</p>
            
            <h3 style="background-color: #f3f4f6; padding: 10px; border-radius: 6px; font-size: 16px;">Client Profile</h3>
            <table style="width: 100%; border-collapse: collapse;">
                <tr><td style="padding: 5px 0; font-weight: bold; width: 40%;">Full Name:</td><td>' . htmlspecialchars($data['fullName']) . '</td></tr>
                <tr><td style="padding: 5px 0; font-weight: bold;">Age:</td><td>' . htmlspecialchars($data['age']) . '</td></tr>
                <tr><td style="padding: 5px 0; font-weight: bold;">Location:</td><td>' . htmlspecialchars($data['location']) . '</td></tr>
                <tr><td style="padding: 5px 0; font-weight: bold;">Occupation:</td><td>' . htmlspecialchars($data['occupation']) . '</td></tr>
                <tr><td style="padding: 5px 0; font-weight: bold;">Counseling For:</td><td>' . htmlspecialchars($data['counselingFor']) . '</td></tr>
            </table>

            <h3 style="background-color: #f3f4f6; padding: 10px; border-radius: 6px; font-size: 16px; margin-top: 20px;">Support Area</h3>
            <p><strong>Primary Interest:</strong> ' . htmlspecialchars($data['serviceArea']) . '</p>
            
            ' . (!empty($data['specificQuestions']) ? '
            <h3 style="background-color: #f3f4f6; padding: 10px; border-radius: 6px; font-size: 16px; margin-top: 20px;">Specific Questions</h3>
            <p style="background-color: #fffbeb; padding: 10px; border-left: 4px solid #f59e0b;">' . htmlspecialchars($data['specificQuestions']) . '</p>
            ' : '') . '

            <h3 style="background-color: #f3f4f6; padding: 10px; border-radius: 6px; font-size: 16px; margin-top: 20px;">Readiness Check</h3>
            <ul style="padding-left: 20px;">
                <li>Commitment Level (1-10): <strong>' . htmlspecialchars($data['commitmentScale'] ?: 'N/A') . '</strong></li>
                <li>Open to Assessments: <strong>' . htmlspecialchars($data['openToAssessments']) . '</strong></li>
            </ul>

            <div style="margin-top: 30px; padding-top: 15px; border-top: 1px solid #e5e7eb; font-size: 11px; color: #9ca3af; text-align: center;">
                This is an automated notification from the Decode Minds Website.
            </div>
        </div>';

        $mail->Body = $messageBody;
        $mail->AltBody = "New Discovery Call Request from " . $data['fullName'];

        $mail->send();
        echo json_encode(["success" => true, "message" => "Booking request sent via SMTP"]);
    } catch (Exception $e) {
        echo json_encode(["success" => false, "message" => "Mailer Error: {$mail->ErrorInfo}"]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Invalid request method"]);
}
?>
