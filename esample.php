
<?php

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// مدیریت درخواست اولیه مرورگر
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

// فقط درخواست POST قبول می‌کنیم
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode([
        "success" => false,
        "message" => "Method not allowed"
    ]);
    exit;
}

// دریافت اطلاعات ارسالی از React
$data = json_decode(file_get_contents("php://input"), true);

$phone = trim($data["phone"] ?? "");

// اعتبارسنجی شماره موبایل
if (!preg_match('/^09\d{9}$/', $phone)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Invalid phone number"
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

    // جستجوی کاربر
    $stmt = $pdo->prepare(
        "SELECT id, name, phone, email
         FROM users
         WHERE phone = :phone
         LIMIT 1"
    );

    $stmt->execute([
        "phone" => $phone
    ]);

    $user = $stmt->fetch();

    if (!$user) {
        http_response_code(404);

        echo json_encode([
            "success" => false,
            "message" => "User not found"
        ]);

        exit;
    }

    // ارسال اطلاعات کاربر به React
    echo json_encode([
        "success" => true,
        "user" => $user
    ], JSON_UNESCAPED_UNICODE);

} catch (PDOException $error) {

    error_log($error->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "Database connection error"
    ]);

}
