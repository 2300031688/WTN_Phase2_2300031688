
package com.example.studentmanagment.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import com.example.studentmanagment.entity.Student;
import com.example.studentmanagment.service.StudentService;

@RestController
@RequestMapping("/students")
public class StudentController {

    @Autowired
    private StudentService studentService;


    // Save student
    @PostMapping
    public Student saveStudent(@RequestBody Student student) {
        return studentService.saveStudent(student);
    }


    // Get all students
    @GetMapping
    public List<Student> getAllStudents() {
        return studentService.getAllStudents();
    }


    // Get student by ID
    @GetMapping("/{id}")
    public Optional<Student> getStudentById(@PathVariable Integer id) {
        return studentService.getStudentById(id);
    }


    // Delete student
    @DeleteMapping("/{id}")
    public String deleteStudent(@PathVariable Integer id) {
        studentService.deleteStudent(id);
        return "Student deleted successfully";
    }


    // Update student
    @PutMapping("/{id}")
    public Student updateStudent(
            @PathVariable Integer id,
            @RequestBody Student student) {

        return studentService.updateStudent(id, student);
    }


    // Find students by department
    @GetMapping("/department/{departmentName}")
    public List<Student> getStudentsByDepartment(
            @PathVariable String departmentName) {

        return studentService.getStudentsByDepartment(departmentName);
    }


    // Find students by name
    @GetMapping("/name/{studentName}")
    public List<Student> getStudentsByName(
            @PathVariable String studentName) {

        return studentService.getStudentsByName(studentName);
    }


    // Find students by marks
    @GetMapping("/marks/{marks}")
    public List<Student> getStudentsByMarks(
            @PathVariable double marks) {

        return studentService.getStudentsByMarks(marks);
    }


    // Pagination
    @GetMapping("/page")
    public Page<Student> getStudentsByPage(
            @RequestParam int page,
            @RequestParam int size) {

        return studentService.getStudentsByPage(page, size);
    }


    // Sort students by name
    @GetMapping("/sort/name")
    public List<Student> sortStudentsByName() {
        return studentService.sortStudentsByName();
    }


    // Sort students by marks
    @GetMapping("/sort/marks")
    public List<Student> sortStudentsByMarks() {
        return studentService.sortStudentsByMarks();
    }


    // JPQL Query 1: Find students by marks
    @GetMapping("/jpql/marks/{marks}")
    public List<Student> getStudentsByMarksJPQL(
            @PathVariable double marks) {

        return studentService.getStudentsWithMarksGreaterThan(marks);
    }


    // JPQL Query 2: Find students by department
    @GetMapping("/jpql/department/{departmentName}")
    public List<Student> getStudentsByDepartmentJPQL(
            @PathVariable String departmentName) {

        return studentService.getStudentsByDepartmentJPQL(departmentName);
    }


    // JPQL Query 3: Find students by name
    @GetMapping("/jpql/name/{name}")
    public List<Student> getStudentsByNameJPQL(
            @PathVariable String name) {

        return studentService.getStudentsByNameJPQL(name);
    }
}
