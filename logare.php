<?php
// 1. Trimiterea/Salvarea datelor
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nume = $_POST['utilizator'] ?? 'Anonim';
    
    // Salvăm numele într-un fișier text
    $fisier = fopen("vizitatori.txt", "a");
    fwrite($fisier, $nume . PHP_EOL);
    fclose($fisier);
    
    echo "<h1>Salut, " . htmlspecialchars($nume) . "! Datele au fost salvate.</h1>";
}

// 2. Scoaterea/Afișarea datelor de pe server
echo "<h3>Lista vizitatorilor înregistrați:</h3>";
if (file_exists("vizitatori.txt")) {
    $continut = file("vizitatori.txt");
    echo "<ul>";
    foreach ($continut as $linie) {
        echo "<li>" . htmlspecialchars($linie) . "</li>";
    }
    echo "<ul>";
} else {
    echo "Niciun vizitator înregistrat încă.";
}

echo '<br><a href="login.html">Înapoi la logare</a>';
?>