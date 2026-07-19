<?php
// Simple database connection
$host = "localhost";
$username = "root";
$password = "root";
$database = "expense_tracker";

$conn = new mysqli($host, $username, $password, $database);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Set timezone
date_default_timezone_set('Asia/Kolkata');

// Start session for user authentication
session_start();
?>