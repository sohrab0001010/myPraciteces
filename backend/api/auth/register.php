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
        "message" => "method not allowed"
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
    !filter_var($email,FILTER_VALIDATE_EMAIL) ||
    !preg_match('/^09\d{9}$/',$phone)
) {
    http_response_code(409);

    echo json_encode([
        "success" => false,
        "message" => "data is not valid"
    ]);
}

require_once "../../config/database.php";

try {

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
            "message" => "the phone number is a duplicate"
        ]);
        exit;
    }

    $stmt = $pdo->prepare(
        "INSERT INTO users(name,phone,email)
         VALUES(:name,:phone,:email)"
    );

    $stmt->execute([
        "name" => $name,
        "phone" => $phone,
        "email" => $email
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Registeration completed successfully",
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
        "message" => "error in saving data"
    ]);
}