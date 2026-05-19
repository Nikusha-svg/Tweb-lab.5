<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nume = $_POST['utilizator'] ?? '';
    
    if (!empty($nume)) {
        // Salvare pe server
        file_put_contents("vizitatori.txt", $nume . PHP_EOL, FILE_APPEND);
        
        // Trimitem "Succes" înapoi la JavaScript
        echo "Succes";
    } else {
        echo "Eroare: Nume gol";
    }
}
?>