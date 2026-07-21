<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

require_once '../../config/database.php';

$response = [];
$data = json_decode(file_get_contents('php://input'), true);

if (empty($data['new_password'])) {
    $response['status'] = 'error';
    $response['message'] = 'Password is required';
    echo json_encode($response);
    exit;
}

if (strlen($data['new_password']) < 6) {
    $response['status'] = 'error';
    $response['message'] = 'Password must be at least 6 characters';
    echo json_encode($response);
    exit;
}

session_start();

// Check if OTP is verified
if (!isset($_SESSION['otp_verified']) || $_SESSION['otp_verified'] !== true) {
    $response['status'] = 'error';
    $response['message'] = 'OTP not verified. Please verify first';
    echo json_encode($response);
    exit;
}

$email = $_SESSION['reset_email'] ?? '';
if (empty($email)) {
    $response['status'] = 'error';
    $response['message'] = 'Session expired. Please try again';
    echo json_encode($response);
    exit;
}

// Hash new password
$hashedPassword = password_hash($data['new_password'], PASSWORD_DEFAULT);

// Update password
$sql = "UPDATE users SET password_hash = ?, updated_at = NOW() WHERE email = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("ss", $hashedPassword, $email);

if ($stmt->execute()) {
    $response['status'] = 'success';
    $response['message'] = 'Password reset successfully';
    
    // Clear session
    unset($_SESSION['reset_otp']);
    unset($_SESSION['reset_email']);
    unset($_SESSION['otp_timestamp']);
    unset($_SESSION['otp_verified']);
} else {
    $response['status'] = 'error';
    $response['message'] = 'Failed to reset password';
}

echo json_encode($response);
?>