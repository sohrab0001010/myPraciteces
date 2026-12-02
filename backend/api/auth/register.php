<?php

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: OPTIONS,PSOT");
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
}


$data = json_decode(file_get_contents("php://input"),true);

$name = trim(
    is_array($data) && is_string($data["name"] ?? null)
    ? $data["name"]
    : ""
);

$phone = trim(
    is_array($data) && is_string($data["phone"])
    ? $data["phone"]
    : ""
);

$email = trim(
    is_array($data) && is_string($data["email"])
    ? $data["email"]
    : ""
);

if (
    $name === "" ||
    !preg_match('/^09\d$/' , $phone) ||
    !filter_var($email,FILTER_VALIDATE_EMAIL) 
) {
    http_response_code(400);

    echo json_encode([
        "success" => false,
        "message" => "information is not valid"
    ]);
}

require_once "./backend/config/database.php";

try {

    

}