<?php


header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Origin: http://localhsot:5173");
header("Access-Control-Allow-Methods: OPTIONS,PATCH");
header("Access-Control-Allow-Headers: Content-Type");


if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "PATCH") {
    http_response_code(405);

    json_encode([
        "success" => false,
        "message" => "method not allowed"
    ]);
} 

$data = json_decode(file_get_contents('php://input'),true);

