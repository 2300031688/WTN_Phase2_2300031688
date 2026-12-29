
package com.example.studentmanagment.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import com.example.studentmanagment.entity.Student;
import com.example.studentmanagment.repository.StudentRepository;
import com.example.studentmanagment.exception.StudentNotFoundException;
import com.example.studentmanagment.exception.DuplicateStudentException;
import com.example.studentmanagment.exception.InvalidMarksException;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    // Create student
    public Student saveStudent(Student student) {

        if (student.getMarks() < 0 || student.getMarks() > 100) {
            throw new InvalidMarksException(
                "Marks must be between 0 and 100");
        }

        if (studentRepository.existsByEmail(student.getEmail())) {
            throw new DuplicateStudentException(
                "Student email already exists");
        }

        return studentRepository.save(student);
    }

    // Get all students
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // Get student by ID
    public Student getStudentById(Integer id) {

        return studentRepository.findById(id)
            .orElseThrow(() ->
                new StudentNotFoundException(
                    "Student not found with ID: " + id));
    }

    // Delete student
    public void deleteStudent(Integer id) {

        Student student = getStudentById(id);
        studentRepository.delete(student);
    }

    // Update student
    public Student updateStudent(Integer id, Student student) {

        Student existingStudent = getStudentById(id);

        if (student.getMarks() < 0 || student.getMarks() > 100) {
            throw new InvalidMarksException(
                "Marks must be between 0 and 100");
        }

        if (!existingStudent.getEmail().equals(student.getEmail())
                && studentRepository.existsByEmail(student.getEmail())) {

            throw new DuplicateStudentException(
                "Student email already exists");
        }

        existingStudent.setStudentName(student.getStudentName());
        existingStudent.setEmail(student.getEmail());
        existingStudent.setMarks(student.getMarks());
        existingStudent.setAddress(student.getAddress());
        existingStudent.setDepartment(student.getDepartment());
        existingStudent.setCourses(student.getCourses());

        return studentRepository.save(existingStudent);
    }

    // Find students by department
    public List<Student> getStudentsByDepartment(String departmentName) {
        return studentRepository.findByDepartment_DepartmentName(departmentName);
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
        return studentRepository.findAll(PageRequest.of(page, size));
    }

    // Sort by name
    public List<Student> sortStudentsByName() {
        return studentRepository.findAll(
            Sort.by("studentName").ascending());
    }

    // Sort by marks
    public List<Student> sortStudentsByMarks() {
        return studentRepository.findAll(
            Sort.by("marks").ascending());
    }

    // JPQL: Find students by marks
    public List<Student> getStudentsWithMarksGreaterThan(double marks) {
        return studentRepository.findStudentsWithMarksGreaterThan(marks);
    }

    // JPQL: Find students by department
    public List<Student> getStudentsByDepartmentJPQL(String departmentName) {
        return studentRepository.findStudentsByDepartment(departmentName);
    }

    // JPQL: Find students by name
    public List<Student> getStudentsByNameJPQL(String name) {
        return studentRepository.findStudentsByName(name);
    }
}
