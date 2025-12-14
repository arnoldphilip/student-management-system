<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

$method = $_SERVER['REQUEST_METHOD'];

// Database connection
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "student_management";

try {
    $conn = new PDO("mysql:host=$servername;dbname=$dbname", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database connection failed: ' . $e->getMessage()]);
    exit;
}

// Handle OPTIONS request
if ($method === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Get student ID from URL if present
$studentId = isset($_GET['id']) ? $_GET['id'] : null;

switch ($method) {
    case 'GET':
        if ($studentId) {
            // Get single student
            $stmt = $conn->prepare("SELECT * FROM students WHERE reg_no = ?");
            $stmt->execute([$studentId]);
            $student = $stmt->fetch(PDO::FETCH_ASSOC);
            if ($student) {
                echo json_encode($student);
            } else {
                http_response_code(404);
                echo json_encode(['error' => 'Student not found']);
            }
        } else {
            // Get all students
            $stmt = $conn->query("SELECT * FROM students");
            $students = $stmt->fetchAll(PDO::FETCH_ASSOC);
            echo json_encode($students);
        }
        break;

    case 'POST':
        // Add new student
        $data = json_decode(file_get_contents('php://input'), true);
        $stmt = $conn->prepare("INSERT INTO students (reg_no, name, gender, dob, phone, email, address, batch) 
                               VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
        try {
            $stmt->execute([
                $data['regNo'],
                $data['name'],
                $data['gender'],
                $data['dob'],
                $data['phone'],
                $data['email'],
                $data['address'],
                $data['batch']
            ]);
            http_response_code(201);
            echo json_encode(['message' => 'Student added successfully']);
        } catch (PDOException $e) {
            http_response_code(400);
            echo json_encode(['error' => 'Failed to add student: ' . $e->getMessage()]);
        }
        break;

    case 'PUT':
        // Update student
        $data = json_decode(file_get_contents('php://input'), true);
        $stmt = $conn->prepare("UPDATE students SET 
                               name = ?, gender = ?, dob = ?, phone = ?, 
                               email = ?, address = ?, batch = ? 
                               WHERE reg_no = ?");
        try {
            $stmt->execute([
                $data['name'],
                $data['gender'],
                $data['dob'],
                $data['phone'],
                $data['email'],
                $data['address'],
                $data['batch'],
                $data['regNo']
            ]);
            echo json_encode(['message' => 'Student updated successfully']);
        } catch (PDOException $e) {
            http_response_code(400);
            echo json_encode(['error' => 'Failed to update student: ' . $e->getMessage()]);
        }
        break;

    case 'DELETE':
        // Delete student
        if ($studentId) {
            $stmt = $conn->prepare("DELETE FROM students WHERE reg_no = ?");
            try {
                $stmt->execute([$studentId]);
                echo json_encode(['message' => 'Student deleted successfully']);
            } catch (PDOException $e) {
                http_response_code(400);
                echo json_encode(['error' => 'Failed to delete student: ' . $e->getMessage()]);
            }
        } else {
            http_response_code(400);
            echo json_encode(['error' => 'Student ID is required']);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed']);
        break;
}
?> 