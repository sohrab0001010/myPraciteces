
<?php

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: OPTIONS, POST");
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

// دریافت اطلاعات از React
$data = json_decode(file_get_contents("php://input"), true);

// استخراج نام و شماره موبایل
$name = trim(is_array($data) && is_string($data["name"] ?? null) ? $data["name"] : "");
$phone = trim(is_array($data) && is_string($data["phone"] ?? null) ? $data["phone"] : "");

// اعتبارسنجی اطلاعات
if ($name === "" || !preg_match('/^09\d{9}$/', $phone)) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "Invalid name or phone number"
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

    // جستجوی کاربر با نام و شماره موبایل
    $stmt = $pdo->prepare(
        "SELECT id, name, phone, email
         FROM users
         WHERE name = :name AND phone = :phone
         LIMIT 1"
    );

    // اجرای کوئری
    $stmt->execute([
        "name" => $name,
        "phone" => $phone
    ]);

    // دریافت اطلاعات کاربر
    $user = $stmt->fetch();

    // بررسی پیدا شدن کاربر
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
