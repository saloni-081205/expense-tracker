<?php
// Simple API router
$request_uri = $_SERVER['REQUEST_URI'];
$request_method = $_SERVER['REQUEST_METHOD'];

// Remove query string from URI
if (strpos($request_uri, '?') !== false) {
    $request_uri = substr($request_uri, 0, strpos($request_uri, '?'));
}

// Route requests to appropriate files
$path = str_replace('/backend/', '', $request_uri);

// Remove leading/trailing slashes
$path = trim($path, '/');

if (empty($path)) {
    echo json_encode(['status' => 'error', 'message' => 'API endpoint required']);
    exit;
}

$file_path = __DIR__ . '/' . $path . '.php';

if (file_exists($file_path)) {
    require_once $file_path;
} else {
    header('HTTP/1.0 404 Not Found');
    echo json_encode(['status' => 'error', 'message' => 'Endpoint not found']);
}
?>