<?php

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// بررسی درخواست OPTIONS
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

// فقط درخواست POST مجاز است
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);

    echo json_encode([
        "success" => false,
        "message" => "Method not allowed"
    ]);

    exit;
}

// دریافت اطلاعات JSON
$data = json_decode(file_get_contents("php://input"), true);

// استخراج اطلاعات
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

// اعتبارسنجی اطلاعات
if (
    $name === "" ||
    !preg_match('/^09\d{9}$/', $phone) ||
    !filter_var($email, FILTER_VALIDATE_EMAIL)
) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "Invalid input"
    ]);

    exit;
}

try {

    // اتصال به دیتابیس
    $pdo = new PDO(
        "mysql:host=127.0.0.1;dbname=test_db;charset=utf8mb4",
        "root",
        "",
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
        ]
    );

    // آماده‌سازی کوئری
    $stmt = $pdo->prepare(
        "INSERT INTO users (name, phone, email)
         VALUES (:name, :phone, :email)"
    );

    // اجرای کوئری
    $stmt->execute([
        "name" => $name,
        "phone" => $phone,
        "email" => $email
    ]);

    // پاسخ موفقیت‌آمیز
    http_response_code(201);

    echo json_encode([
        "success" => true,
        "message" => "User registered successfully",
        "user" => [
            "id" => $pdo->lastInsertId(),
            "name" => $name,
            "phone" => $phone,
            "email" => $email
        ]
    ], JSON_UNESCAPED_UNICODE);

} catch (PDOException $error) {

    error_log($error->getMessage());

    // شماره تلفن یا ایمیل تکراری
    if ($error->getCode() === "23000") {
        http_response_code(409);

        echo json_encode([
            "success" => false,
            "message" => "Phone or email already exists"
        ]);

        exit;
    }

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "Database error"
    ]);
}