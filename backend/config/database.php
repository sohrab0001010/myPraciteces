<?php


$host = "127.0.0.1";
$dbname = "test_db";
$username = "root";
$password = "";


try {

    $pdo = new PDO(
        "mysql:host=127.0.0.1;dbname=test_db;charset=utf8mb4",
        $username,
        $password,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]
    );

} catch (PDOException $error) {
    error_log($error->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "connection to datase failed"
    ]);
    exit;
}