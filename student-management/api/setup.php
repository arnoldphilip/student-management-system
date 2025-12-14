<?php
require_once 'config.php';

try {
    // Create database if not exists
    $pdo->exec("CREATE DATABASE IF NOT EXISTS student_management");
    $pdo->exec("USE student_management");

    // Drop existing table if it exists
    $pdo->exec("DROP TABLE IF EXISTS students");

    // Create students table with correct structure
    $pdo->exec("CREATE TABLE students (
        id INT AUTO_INCREMENT PRIMARY KEY,
        reg_no VARCHAR(14) UNIQUE NOT NULL,
        name VARCHAR(100) NOT NULL,
        department VARCHAR(4) NOT NULL,
        section ENUM('A', 'B', 'C', 'D') NOT NULL,
        gender ENUM('MALE', 'FEMALE', 'OTHER') NOT NULL,
        dob DATE NOT NULL,
        phone VARCHAR(20) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        batch VARCHAR(2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )");

    echo "Database and tables created successfully!";
} catch (PDOException $e) {
    die("Error: " . $e->getMessage());
}
?> 