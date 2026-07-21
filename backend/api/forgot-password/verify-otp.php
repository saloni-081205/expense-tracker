<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

$response = [];
$data = json_decode(file_get_contents('php://input'), true);

if (empty($data['otp'])) {
    $response['status'] = 'error';
    $response['message'] = 'OTP is required';
    echo json_encode($response);
    exit;
}

session_start();

// Check if OTP exists in session
if (!isset($_SESSION['reset_otp']) || !isset($_SESSION['reset_email'])) {
    $response['status'] = 'error';
    $response['message'] = 'Session expired. Please request OTP again';
    echo json_encode($response);
    exit;
}

// Check OTP expiry (10 minutes)
$otp_time = $_SESSION['otp_timestamp'] ?? 0;
if (time() - $otp_time > 600) {
    $response['status'] = 'error';
    $response['message'] = 'OTP expired. Please request again';
    echo json_encode($response);
    exit;
}

// Verify OTP
if ($_SESSION['reset_otp'] == $data['otp']) {
    $response['status'] = 'success';
    $response['message'] = 'OTP verified successfully';
    $_SESSION['otp_verified'] = true;
} else {
    $response['status'] = 'error';
    $response['message'] = 'Invalid OTP. Please try again';
}

echo json_encode($response);
?>