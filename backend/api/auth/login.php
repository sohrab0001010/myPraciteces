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
    http_response_code(400);
    
    echo json_encode([
        "success" => false,
        "message" => "method not allowed"
    ]);
    exit;
}


$data = json_decode(file_get_contents('php://input'),true);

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
    !preg_match('/^09\d{9}$/' , $phone) ||
    !filter_var($email,FILTER_VALIDATE_EMAIL)
    ) {
    http_response_code(405);

    echo json_encode([
        "success" => false,
        "message" => "phone number is not valid"
    ]);
    exit;
}




try {

    require_once "../../config/database.php";

    $stmt = $pdo->prepare(
        "SELECT name,phone,email
         FROM users
         WHERE phone = :phone AND email = :email
         LIMIT 1"
    );

    $stmt->execute([
        "phone" => $phone,
        "email" => $email
        
    ]);

    $user = $stmt->fetch();

    if (!$user) {
        http_response_code(404);

        echo json_encode([
            "success" => false,
            "message" => "nto found user"
        ]);
        exit;
    }

    echo json_encode([
        "success" => true,
        "user" => $user
    ],JSON_UNESCAPED_UNICODE);


} catch (PDOException $error) {

    error_log($error->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "error in saving data"
    ]);
}