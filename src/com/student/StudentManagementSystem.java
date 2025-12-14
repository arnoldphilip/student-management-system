package com.student;

import com.student.model.Student;
import com.student.service.StudentService;

import java.sql.Date;
import java.sql.SQLException;
import java.util.List;
import java.util.Scanner;

public class StudentManagementSystem {
    private static final StudentService studentService = new StudentService();
    private static final Scanner scanner = new Scanner(System.in);

    public static void main(String[] args) {
        while (true) {
            System.out.println("\nStudent Management System");
            System.out.println("1. Add Student");
            System.out.println("2. View All Students");
            System.out.println("3. View Student by Registration Number");
            System.out.println("4. Update Student");
            System.out.println("5. Delete Student");
            System.out.println("6. Exit");
            System.out.print("Enter your choice: ");

            int choice = scanner.nextInt();
            scanner.nextLine(); // Consume newline

            try {
                switch (choice) {
                    case 1:
                        addStudent();
                        break;
                    case 2:
                        viewAllStudents();
                        break;
                    case 3:
                        viewStudentByRegNo();
                        break;
                    case 4:
                        updateStudent();
                        break;
                    case 5:
                        deleteStudent();
                        break;
                    case 6:
                        System.out.println("Exiting...");
                        System.exit(0);
                    default:
                        System.out.println("Invalid choice!");
                }
            } catch (SQLException e) {
                System.out.println("Database error: " + e.getMessage());
            } catch (IllegalArgumentException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
    }

    private static void addStudent() throws SQLException {
        Student student = new Student();
        
        System.out.print("Enter Registration Number: ");
        student.setRegNo(scanner.nextLine());
        
        System.out.print("Enter Name: ");
        student.setName(scanner.nextLine());
        
        System.out.print("Enter Gender (MALE/FEMALE/OTHER): ");
        student.setGender(scanner.nextLine());
        
        System.out.print("Enter Date of Birth (YYYY-MM-DD): ");
        student.setDob(Date.valueOf(scanner.nextLine()));
        
        System.out.print("Enter Phone Number: ");
        student.setPhone(scanner.nextLine());
        
        System.out.print("Enter Email: ");
        student.setEmail(scanner.nextLine());
        
        System.out.print("Enter Address: ");
        student.setAddress(scanner.nextLine());
        
        System.out.print("Enter Batch: ");
        student.setBatch(scanner.nextLine());

        studentService.addStudent(student);
        System.out.println("Student added successfully!");
    }

    private static void viewAllStudents() throws SQLException {
        List<Student> students = studentService.getAllStudents();
        if (students.isEmpty()) {
            System.out.println("No students found!");
            return;
        }

        System.out.println("\nAll Students:");
        System.out.println("--------------------------------------------------------------------------------------------------------");
        System.out.printf("%-15s %-20s %-10s %-12s %-15s %-25s %-10s\n", 
            "Reg No", "Name", "Gender", "DOB", "Phone", "Email", "Batch");
        System.out.println("--------------------------------------------------------------------------------------------------------");

        for (Student student : students) {
            System.out.printf("%-15s %-20s %-10s %-12s %-15s %-25s %-10s\n",
                student.getRegNo(), student.getName(), student.getGender(),
                student.getDob(), student.getPhone(), student.getEmail(),
                student.getBatch());
        }
    }

    private static void viewStudentByRegNo() throws SQLException {
        System.out.print("Enter Registration Number: ");
        String regNo = scanner.nextLine();

        Student student = studentService.getStudentByRegNo(regNo);
        System.out.println("\nStudent Details:");
        System.out.println("Registration Number: " + student.getRegNo());
        System.out.println("Name: " + student.getName());
        System.out.println("Gender: " + student.getGender());
        System.out.println("Date of Birth: " + student.getDob());
        System.out.println("Phone: " + student.getPhone());
        System.out.println("Email: " + student.getEmail());
        System.out.println("Address: " + student.getAddress());
        System.out.println("Batch: " + student.getBatch());
    }

    private static void updateStudent() throws SQLException {
        System.out.print("Enter Registration Number of student to update: ");
        String regNo = scanner.nextLine();

        Student existingStudent = studentService.getStudentByRegNo(regNo);
        Student updatedStudent = new Student();
        updatedStudent.setRegNo(regNo);

        System.out.print("Enter new Name (current: " + existingStudent.getName() + "): ");
        updatedStudent.setName(scanner.nextLine());

        System.out.print("Enter new Gender (current: " + existingStudent.getGender() + "): ");
        updatedStudent.setGender(scanner.nextLine());

        System.out.print("Enter new Date of Birth (YYYY-MM-DD) (current: " + existingStudent.getDob() + "): ");
        updatedStudent.setDob(Date.valueOf(scanner.nextLine()));

        System.out.print("Enter new Phone Number (current: " + existingStudent.getPhone() + "): ");
        updatedStudent.setPhone(scanner.nextLine());

        System.out.print("Enter new Email (current: " + existingStudent.getEmail() + "): ");
        updatedStudent.setEmail(scanner.nextLine());

        System.out.print("Enter new Address (current: " + existingStudent.getAddress() + "): ");
        updatedStudent.setAddress(scanner.nextLine());

        System.out.print("Enter new Batch (current: " + existingStudent.getBatch() + "): ");
        updatedStudent.setBatch(scanner.nextLine());

        studentService.updateStudent(updatedStudent);
        System.out.println("Student updated successfully!");
    }

    private static void deleteStudent() throws SQLException {
        System.out.print("Enter Registration Number of student to delete: ");
        String regNo = scanner.nextLine();

        System.out.print("Are you sure you want to delete this student? (yes/no): ");
        String confirmation = scanner.nextLine().toLowerCase();

        if (confirmation.equals("yes")) {
            studentService.deleteStudent(regNo);
            System.out.println("Student deleted successfully!");
        } else {
            System.out.println("Deletion cancelled.");
        }
    }
} 