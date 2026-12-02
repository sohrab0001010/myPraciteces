
<?php

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, OPTIONS");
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

require_once "../../config/database.php";

// دریافت اطلاعات از React
$data = json_decode(file_get_contents("php://input"), true);

// بررسی و استخراج اطلاعات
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

// اعتبارسنجی
if (
    $name === "" ||
    !preg_match('/^09\d{9}$/', $phone) ||
    !filter_var($email, FILTER_VALIDATE_EMAIL)
) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "اطلاعات وارد شده معتبر نیست"
    ]);

    exit;
}

try {

    // بررسی شماره تلفن تکراری
    $stmt = $pdo->prepare(
        "SELECT id FROM users WHERE phone = :phone LIMIT 1"
    );

    $stmt->execute([
        "phone" => $phone
    ]);

    if ($stmt->fetch()) {
        http_response_code(409);

        echo json_encode([
            "success" => false,
            "message" => "این شماره تلفن قبلاً ثبت شده است"
        ]);

        exit;
    }

    // ثبت کاربر جدید
    $stmt = $pdo->prepare(
        "INSERT INTO users (name, phone, email)
         VALUES (:name, :phone, :email)"
    );

    $stmt->execute([
        "name" => $name,
        "phone" => $phone,
        "email" => $email
    ]);

    http_response_code(201);

    echo json_encode([
        "success" => true,
        "message" => "ثبت نام با موفقیت انجام شد",
        "user" => [
            "id" => $pdo->lastInsertId(),
            "name" => $name,
            "phone" => $phone,
            "email" => $email
        ]
    ]);

} catch (PDOException $error) {

    error_log($error->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "خطا در ثبت اطلاعات"
    ]);
}
