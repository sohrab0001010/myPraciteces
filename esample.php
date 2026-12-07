
<?php

header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: PATCH, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "PATCH") {
    http_response_code(405);
    echo json_encode([
        "success" => false,
        "message" => "Method not allowed"
    ]);
    exit;
}

$data = json_decode(file_get_contents("php://input"), true);

$phone = $data["phone"] ?? "";
$field = $data["field"] ?? "";
$value = trim($data["value"] ?? "");

$allowedFields = ["name", "phone", "email"];

if (
    !is_string($phone) ||
    !is_string($field) ||
    !is_string($value) ||
    !in_array($field, $allowedFields, true) ||
    $value === ""
) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Invalid data"
    ]);
    exit;
}

require_once "../../config/database.php";

try {

    $stmt = $pdo->prepare(
        "UPDATE users SET $field = :value WHERE phone = :phone"
    );

    $stmt->execute([
        "value" => $value,
        "phone" => $phone
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Information updated successfully"
    ]);

} catch (PDOException $error) {

    error_log($error->getMessage());

    http_response_code(500);

    echo json_encode([
        "success" => false,
        "message" => "Update failed"
    ]);
}
