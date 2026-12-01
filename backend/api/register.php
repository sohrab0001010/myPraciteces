<?php

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: OPTIONS,POST");
header("Access-Control-Allow-Headers: Content-Type");


if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);

    echo json_encode([
        "success" => false,
        "message" => "Method not allowed"
    ]);
    exit;
}

$data = json_decode(file_get_contents('php://input'),true);

$name = trim(
    is_array($data) && is_string($data["name"] ?? null)
    ? $data["name"]
    : ""
);

$phone = trim(
    is_array($data) && is_string($data["phone"] ?? null)
    ? $data["phone"]
    : ""
);

$email = trim(
    is_array($data) && is_string($data["email"] ?? null)
    ? $data["email"]
    : ""
);

if (
    $name === "" || 
    !preg_match('/^09\d{9}$/',$phone) ||
    !filter_var($email,FILTER_VALIDATE_EMAIL)
) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "inputs is not valid"
    ]);
    exit;
}

try {

    $pdo = new PDO(
        "mysql:host=127.0.0.1;dbname=test_db;charset=utf8mb4",
        "root",
        "",
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
        ]
    );

    $stmt = $pdo->prepare(
        "INSERT INTO users (name,phone,email)
        VALUES (:name,:phone,:email)"
    );

    $stmt->execute([
        "name" => $name,
        "phone" => $phone,
        "email" => $email
    ]);

    http_response_code(201);

    echo json_encode([
        "success" => true,
        "message" => "user registered successfully",
        "user" => [
            "id" => $pdo->lastInsertId(),
            "name" => $name,
            "phone" => $phone,
            "email" => $email
        ]
    ]);

} catch (PDOException $error) {
    error_log($error->getMessage());

    if ($error->getCode() === "23000") {
        http_response_code(409);

        echo json_encode([
            "success" => false,
            "message" => "phone or email already exist"
        ]);
        exit;
    }

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "database connection error"
    ]);
}