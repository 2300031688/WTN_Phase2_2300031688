package com.example.studentmanagment.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.studentmanagment.entity.Student;
import com.example.studentmanagment.repository.StudentRepository;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    // Save student
    public Student saveStudent(Student student) {
        return studentRepository.save(student);
    }

    // Get all students
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // Get student by ID
    public Optional<Student> getStudentById(int id) {
        return studentRepository.findById(id);
    }

    // Delete student by ID
    public void deleteStudent(int id) {
        studentRepository.deleteById(id);
    }

    // Find students by department
public List<Student> getStudentsByDepartment(String department) {
    return studentRepository.findByDepartment(department);
}

// Find students by name
public List<Student> getStudentsByName(String studentName) {
    return studentRepository.findByStudentName(studentName);
}

// Find students with marks greater than given marks
public List<Student> getStudentsByMarks(double marks) {
    return studentRepository.findByMarksGreaterThan(marks);
}
    
}