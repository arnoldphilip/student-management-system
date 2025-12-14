<?php
require_once 'config.php';

// Use the database
try {
    $pdo->exec("USE student_management");
    
    // Check if table exists
    $tableExists = $pdo->query("SHOW TABLES LIKE 'students'")->rowCount() > 0;
    if (!$tableExists) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Database table not initialized. Please run setup.php first.']);
        exit;
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database connection error: ' . $e->getMessage()]);
    exit;
}

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type');

try {
    switch ($_SERVER['REQUEST_METHOD']) {
        case 'GET':
            if (isset($_GET['id'])) {
                // Get single student
                $stmt = $pdo->prepare("SELECT * FROM students WHERE id = ?");
                $stmt->execute([$_GET['id']]);
                $student = $stmt->fetch(PDO::FETCH_ASSOC);
                echo json_encode($student ? [$student] : []);
            } else {
                // Get all students
                $stmt = $pdo->query("SELECT * FROM students ORDER BY reg_no");
                $students = $stmt->fetchAll(PDO::FETCH_ASSOC);
                echo json_encode($students ?: []);
            }
            break;

        case 'POST':
            $data = json_decode(file_get_contents('php://input'), true);
            
            // Validate required fields
            $requiredFields = ['reg_no', 'name', 'department', 'section', 'gender', 'dob', 'phone', 'email', 'batch'];
            foreach ($requiredFields as $field) {
                if (empty($data[$field])) {
                    throw new Exception("Missing required field: $field");
                }
            }

            // Validate Reg No (14 digits)
            if (!preg_match('/^\d{14}$/', $data['reg_no'])) {
                throw new Exception('Registration number must be exactly 14 digits');
            }

            // Validate Department (max 4 letters)
            if (!preg_match('/^[A-Za-z]{1,4}$/', $data['department'])) {
                throw new Exception('Department must be 1-4 letters');
            }

            // Validate Section (A-D)
            if (!in_array($data['section'], ['A', 'B', 'C', 'D'])) {
                throw new Exception('Section must be A, B, C, or D');
            }

            // Validate Gender
            if (!in_array($data['gender'], ['MALE', 'FEMALE', 'OTHER'])) {
                throw new Exception('Invalid gender');
            }

            // Validate Batch (last 2 digits of year)
            $currentYear = date('Y');
            $lastTwoDigits = substr($currentYear, -2);
            if (!preg_match('/^\d{2}$/', $data['batch']) || $data['batch'] > $lastTwoDigits) {
                throw new Exception('Batch must be valid last 2 digits of year');
            }

            try {
                $stmt = $pdo->prepare("INSERT INTO students (reg_no, name, department, section, gender, dob, phone, email, batch) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
                $stmt->execute([
                    $data['reg_no'],
                    $data['name'],
                    $data['department'],
                    $data['section'],
                    $data['gender'],
                    $data['dob'],
                    $data['phone'],
                    $data['email'],
                    $data['batch']
                ]);
                echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
            } catch (PDOException $e) {
                if ($e->getCode() == 23000) { // Duplicate entry
                    throw new Exception('Student with this registration number or email already exists');
                }
                throw $e;
            }
            break;

        case 'PUT':
            if (!isset($_GET['id'])) {
                throw new Exception('Student ID is required');
            }

            $data = json_decode(file_get_contents('php://input'), true);
            
            // Validate required fields
            $requiredFields = ['reg_no', 'name', 'department', 'section', 'gender', 'dob', 'phone', 'email', 'batch'];
            foreach ($requiredFields as $field) {
                if (empty($data[$field])) {
                    throw new Exception("Missing required field: $field");
                }
            }

            // Validate Reg No (14 digits)
            if (!preg_match('/^\d{14}$/', $data['reg_no'])) {
                throw new Exception('Registration number must be exactly 14 digits');
            }

            // Validate Department (max 4 letters)
            if (!preg_match('/^[A-Za-z]{1,4}$/', $data['department'])) {
                throw new Exception('Department must be 1-4 letters');
            }

            // Validate Section (A-D)
            if (!in_array($data['section'], ['A', 'B', 'C', 'D'])) {
                throw new Exception('Section must be A, B, C, or D');
            }

            // Validate Gender
            if (!in_array($data['gender'], ['MALE', 'FEMALE', 'OTHER'])) {
                throw new Exception('Invalid gender');
            }

            // Validate Batch (last 2 digits of year)
            $currentYear = date('Y');
            $lastTwoDigits = substr($currentYear, -2);
            if (!preg_match('/^\d{2}$/', $data['batch']) || $data['batch'] > $lastTwoDigits) {
                throw new Exception('Batch must be valid last 2 digits of year');
            }

            $stmt = $pdo->prepare("UPDATE students SET reg_no = ?, name = ?, department = ?, section = ?, gender = ?, dob = ?, phone = ?, email = ?, batch = ? WHERE id = ?");
            $stmt->execute([
                $data['reg_no'],
                $data['name'],
                $data['department'],
                $data['section'],
                $data['gender'],
                $data['dob'],
                $data['phone'],
                $data['email'],
                $data['batch'],
                $_GET['id']
            ]);
            echo json_encode(['success' => true]);
            break;

        case 'DELETE':
            if (!isset($_GET['id'])) {
                throw new Exception('Student ID is required');
            }

            $stmt = $pdo->prepare("DELETE FROM students WHERE id = ?");
            $stmt->execute([$_GET['id']]);
            echo json_encode(['success' => true]);
            break;

        default:
            throw new Exception('Method not allowed');
    }
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
?> 