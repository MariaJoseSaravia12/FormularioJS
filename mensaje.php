<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nombre = htmlspecialchars(trim($_POST['nombre']));

    if (!empty($nombre)) {
        echo "Gracias <strong>$nombre</strong> por contactarnos. Te responderemos pronto.";
    } else {
        echo "Gracias por tu mensaje.";
    }
} else {
    http_response_code(405);
    echo "Método no permitido";
}
