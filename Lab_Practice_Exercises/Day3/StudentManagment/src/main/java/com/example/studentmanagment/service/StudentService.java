
package com.example.studentmanagment.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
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
    public Optional<Student> getStudentById(Integer id) {
        return studentRepository.findById(id);
    }


    // Delete student
    public void deleteStudent(Integer id) {
        studentRepository.deleteById(id);
    }


    // Update student
    public Student updateStudent(Integer id, Student student) {

        Student existingStudent = studentRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Student not found"));

        existingStudent.setStudentName(student.getStudentName());
        existingStudent.setEmail(student.getEmail());
        existingStudent.setMarks(student.getMarks());
        existingStudent.setDepartment(student.getDepartment());
        existingStudent.setAddress(student.getAddress());
        existingStudent.setCourses(student.getCourses());

        return studentRepository.save(existingStudent);
    }


    // Find students by department
    public List<Student> getStudentsByDepartment(String departmentName) {
        return studentRepository.findByDepartment_DepartmentName(
                departmentName);
    }


    // Find students by name
    public List<Student> getStudentsByName(String studentName) {
        return studentRepository.findByStudentName(studentName);
    }


    // Find students by marks
    public List<Student> getStudentsByMarks(double marks) {
        return studentRepository.findByMarksGreaterThan(marks);
    }


    // Pagination
    public Page<Student> getStudentsByPage(int page, int size) {
        return studentRepository.findAll(
                PageRequest.of(page, size));
    }


    // Sort students by name
    public List<Student> sortStudentsByName() {
        return studentRepository.findAll(
                Sort.by("studentName").ascending());
    }


    // Sort students by marks
    public List<Student> sortStudentsByMarks() {
        return studentRepository.findAll(
                Sort.by("marks").ascending());
    }


    // JPQL Query 1: Find students by marks
    public List<Student> getStudentsWithMarksGreaterThan(double marks) {
        return studentRepository.findStudentsWithMarksGreaterThan(marks);
    }


    // JPQL Query 2: Find students by department
    public List<Student> getStudentsByDepartmentJPQL(
            String departmentName) {

        return studentRepository.findStudentsByDepartment(departmentName);
    }


    // JPQL Query 3: Find students by name
    public List<Student> getStudentsByNameJPQL(String name) {
        return studentRepository.findStudentsByName(name);
    }
}
