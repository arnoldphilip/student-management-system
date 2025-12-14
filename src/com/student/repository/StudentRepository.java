package com.student.repository;

import com.student.model.Student;
import com.student.util.DatabaseUtil;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class StudentRepository {
    private static final String INSERT_SQL = "INSERT INTO students (reg_no, name, gender, dob, phone, email, address, batch) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
    private static final String SELECT_ALL_SQL = "SELECT * FROM students";
    private static final String SELECT_BY_REG_NO_SQL = "SELECT * FROM students WHERE reg_no = ?";
    private static final String UPDATE_SQL = "UPDATE students SET name = ?, gender = ?, dob = ?, phone = ?, email = ?, address = ?, batch = ? WHERE reg_no = ?";
    private static final String DELETE_SQL = "DELETE FROM students WHERE reg_no = ?";

    public void save(Student student) throws SQLException {
        try (Connection conn = DatabaseUtil.getConnection();
             PreparedStatement stmt = conn.prepareStatement(INSERT_SQL)) {
            
            stmt.setString(1, student.getRegNo());
            stmt.setString(2, student.getName());
            stmt.setString(3, student.getGender());
            stmt.setDate(4, student.getDob());
            stmt.setString(5, student.getPhone());
            stmt.setString(6, student.getEmail());
            stmt.setString(7, student.getAddress());
            stmt.setString(8, student.getBatch());
            
            stmt.executeUpdate();
        }
    }

    public List<Student> findAll() throws SQLException {
        List<Student> students = new ArrayList<>();
        
        try (Connection conn = DatabaseUtil.getConnection();
             Statement stmt = conn.createStatement();
             ResultSet rs = stmt.executeQuery(SELECT_ALL_SQL)) {
            
            while (rs.next()) {
                students.add(mapResultSetToStudent(rs));
            }
        }
        
        return students;
    }

    public Student findByRegNo(String regNo) throws SQLException {
        try (Connection conn = DatabaseUtil.getConnection();
             PreparedStatement stmt = conn.prepareStatement(SELECT_BY_REG_NO_SQL)) {
            
            stmt.setString(1, regNo);
            try (ResultSet rs = stmt.executeQuery()) {
                if (rs.next()) {
                    return mapResultSetToStudent(rs);
                }
            }
        }
        
        return null;
    }

    public void update(Student student) throws SQLException {
        try (Connection conn = DatabaseUtil.getConnection();
             PreparedStatement stmt = conn.prepareStatement(UPDATE_SQL)) {
            
            stmt.setString(1, student.getName());
            stmt.setString(2, student.getGender());
            stmt.setDate(3, student.getDob());
            stmt.setString(4, student.getPhone());
            stmt.setString(5, student.getEmail());
            stmt.setString(6, student.getAddress());
            stmt.setString(7, student.getBatch());
            stmt.setString(8, student.getRegNo());
            
            stmt.executeUpdate();
        }
    }

    public void delete(String regNo) throws SQLException {
        try (Connection conn = DatabaseUtil.getConnection();
             PreparedStatement stmt = conn.prepareStatement(DELETE_SQL)) {
            
            stmt.setString(1, regNo);
            stmt.executeUpdate();
        }
    }

    private Student mapResultSetToStudent(ResultSet rs) throws SQLException {
        Student student = new Student();
        student.setRegNo(rs.getString("reg_no"));
        student.setName(rs.getString("name"));
        student.setGender(rs.getString("gender"));
        student.setDob(rs.getDate("dob"));
        student.setPhone(rs.getString("phone"));
        student.setEmail(rs.getString("email"));
        student.setAddress(rs.getString("address"));
        student.setBatch(rs.getString("batch"));
        return student;
    }
} 