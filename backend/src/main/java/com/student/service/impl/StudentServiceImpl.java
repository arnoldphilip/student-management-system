package com.student.service.impl;

import com.student.model.Student;
import com.student.repository.StudentRepository;
import com.student.service.StudentService;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;

    @Autowired
    public StudentServiceImpl(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Override
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    @Override
    public Student getStudentByRegNo(String regNo) {
        return studentRepository.findById(regNo)
                .orElseThrow(() -> new EntityNotFoundException("Student not found with regNo: " + regNo));
    }

    @Override
    public Student createStudent(Student student) {
        if (studentRepository.existsByEmail(student.getEmail())) {
            throw new IllegalArgumentException("Email already exists");
        }
        if (studentRepository.existsByPhone(student.getPhone())) {
            throw new IllegalArgumentException("Phone number already exists");
        }
        return studentRepository.save(student);
    }

    @Override
    public Student updateStudent(String regNo, Student student) {
        Student existingStudent = getStudentByRegNo(regNo);
        
        // Check if email is being changed and if it already exists
        if (!existingStudent.getEmail().equals(student.getEmail()) 
            && studentRepository.existsByEmail(student.getEmail())) {
            throw new IllegalArgumentException("Email already exists");
        }
        
        // Check if phone is being changed and if it already exists
        if (!existingStudent.getPhone().equals(student.getPhone()) 
            && studentRepository.existsByPhone(student.getPhone())) {
            throw new IllegalArgumentException("Phone number already exists");
        }

        // Update fields
        existingStudent.setName(student.getName());
        existingStudent.setGender(student.getGender());
        existingStudent.setDob(student.getDob());
        existingStudent.setPhone(student.getPhone());
        existingStudent.setEmail(student.getEmail());
        existingStudent.setAddress(student.getAddress());
        existingStudent.setBatch(student.getBatch());

        return studentRepository.save(existingStudent);
    }

    @Override
    public void deleteStudent(String regNo) {
        if (!studentRepository.existsById(regNo)) {
            throw new EntityNotFoundException("Student not found with regNo: " + regNo);
        }
        studentRepository.deleteById(regNo);
    }

    @Override
    public List<Student> searchStudents(String query) {
        return studentRepository.findByNameContainingIgnoreCase(query);
    }

    @Override
    public List<Student> getStudentsByBatch(String batch) {
        return studentRepository.findByBatch(batch);
    }
} 