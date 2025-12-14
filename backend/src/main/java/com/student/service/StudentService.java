package com.student.service;

import com.student.model.Student;
import com.student.repository.StudentRepository;

import java.sql.SQLException;
import java.util.List;

public class StudentService {
    private final StudentRepository studentRepository;

    public StudentService() {
        this.studentRepository = new StudentRepository();
    }

    public void addStudent(Student student) throws SQLException {
        // Check if student with same registration number exists
        Student existingStudent = studentRepository.findByRegNo(student.getRegNo());
        if (existingStudent != null) {
            throw new IllegalArgumentException("Student with registration number " + student.getRegNo() + " already exists");
        }

        studentRepository.save(student);
    }

    public List<Student> getAllStudents() throws SQLException {
        return studentRepository.findAll();
    }

    public Student getStudentByRegNo(String regNo) throws SQLException {
        Student student = studentRepository.findByRegNo(regNo);
        if (student == null) {
            throw new IllegalArgumentException("Student with registration number " + regNo + " not found");
        }
        return student;
    }

    public void updateStudent(Student student) throws SQLException {
        // Check if student exists
        Student existingStudent = studentRepository.findByRegNo(student.getRegNo());
        if (existingStudent == null) {
            throw new IllegalArgumentException("Student with registration number " + student.getRegNo() + " not found");
        }

        studentRepository.update(student);
    }

    public void deleteStudent(String regNo) throws SQLException {
        // Check if student exists
        Student existingStudent = studentRepository.findByRegNo(regNo);
        if (existingStudent == null) {
            throw new IllegalArgumentException("Student with registration number " + regNo + " not found");
        }

        studentRepository.delete(regNo);
    }

    public List<Student> searchStudents(String query) {
        // Implementation needed
        throw new UnsupportedOperationException("Method not implemented");
    }

    public List<Student> getStudentsByBatch(String batch) {
        // Implementation needed
        throw new UnsupportedOperationException("Method not implemented");
    }
} 