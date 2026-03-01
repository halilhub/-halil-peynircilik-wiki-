<?php
header('Content-Type: text/plain');

$filesToCheck = [
    'error_log',
    '../error_log',
    '../public_html/error_log'
];

foreach ($filesToCheck as $file) {
    echo "=== Checking $file ===\n";
    if (file_exists($file)) {
        $lines = file($file);
        $lastLines = array_slice($lines, -50);
        foreach ($lastLines as $line) {
            echo $line;
        }
    } else {
        echo "File does not exist.\n";
    }
    echo "\n";
}
