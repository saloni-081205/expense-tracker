<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

require_once '../../config/database.php';

$response = [];
$data = json_decode(file_get_contents('php://input'), true);

if (empty($data['email'])) {
    $response['status'] = 'error';
    $response['message'] = 'Email is required';
    echo json_encode($response);
    exit;
}

// Check if email exists
$checkSql = "SELECT user_id FROM users WHERE email = ?";
$checkStmt = $conn->prepare($checkSql);
$checkStmt->bind_param("s", $data['email']);
$checkStmt->execute();
$checkStmt->store_result();

if ($checkStmt->num_rows === 0) {
    $response['status'] = 'error';
    $response['message'] = 'Email not found';
    echo json_encode($response);
    exit;
}

// Generate 6-digit OTP
$otp = rand(100000, 999999);

// Store OTP in session (simple approach without complex session management)
session_start();
$_SESSION['reset_otp'] = $otp;
$_SESSION['reset_email'] = $data['email'];
$_SESSION['otp_timestamp'] = time();

// In a real application, you would send this via email
// For demo, we'll return it in response
$response['status'] = 'success';
$response['message'] = 'OTP sent successfully';
$response['otp'] = $otp; // In production, don't send OTP in response, send via email

echo json_encode($response);
?>