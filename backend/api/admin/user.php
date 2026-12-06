<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: OPTIONS,GET");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "GET") {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "method not allowed"
    ]);
    exit;
}



try {

    require_once "../../config/database.php";

    $stmt = $pdo->query(
        "SELECT id,name,phone,email,role FROM users"
    );

    $users = $stmt->fetchAll();

    echo json_encode([
        "success" => true,
        "users" => $users
    ]);

} catch (PDOException $error) {
    error_log($error->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "error connection to database"
    ]);
}