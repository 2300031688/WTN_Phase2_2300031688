
package com.example.studentmanagment.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.example.studentmanagment.entity.Student;
import com.example.studentmanagment.service.StudentService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;

@RestController
@RequestMapping("/students")
@Tag(name = "Student APIs", description = "Manage student records")
public class StudentController {

    @Autowired
    private StudentService studentService;

    // Create student
    @PostMapping
    @Operation(summary = "Create Student",
            description = "Add a new student to the database")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Student created successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid student details"),
        @ApiResponse(responseCode = "409", description = "Duplicate student email")
    })
    public Student saveStudent(@Valid @RequestBody Student student) {
        return studentService.saveStudent(student);
    }

    // Get all students
    @GetMapping
    @Operation(summary = "Get All Students",
            description = "Retrieve all student records")
    @ApiResponse(responseCode = "200", description = "Students retrieved successfully")
    public List<Student> getAllStudents() {
        return studentService.getAllStudents();
    }

    // Get student by ID
    @GetMapping("/{id}")
    @Operation(summary = "Get Student By ID",
            description = "Retrieve a student using student ID")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Student found"),
        @ApiResponse(responseCode = "404", description = "Student not found")
    })
    public Student getStudentById(
            @Parameter(description = "Enter student ID", example = "1")
            @PathVariable Integer id) {
        return studentService.getStudentById(id);
    }

    // Delete student
    @DeleteMapping("/{id}")
    @Operation(summary = "Delete Student",
            description = "Delete a student using student ID")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Student deleted successfully"),
        @ApiResponse(responseCode = "404", description = "Student not found")
    })
    public String deleteStudent(
            @Parameter(description = "Enter student ID", example = "1")
            @PathVariable Integer id) {
        studentService.deleteStudent(id);
        return "Student deleted successfully";
    }

    // Update student
    @PutMapping("/{id}")
    @Operation(summary = "Update Student",
            description = "Update existing student details")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Student updated successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid student details"),
        @ApiResponse(responseCode = "404", description = "Student not found"),
        @ApiResponse(responseCode = "409", description = "Duplicate student email")
    })
    public Student updateStudent(
            @Parameter(description = "Enter student ID", example = "1")
            @PathVariable Integer id,
            @Valid @RequestBody Student student) {
        return studentService.updateStudent(id, student);
    }

    // Find students by department
    @GetMapping("/department/{departmentName}")
    @Operation(summary = "Find Students By Department",
            description = "Retrieve students belonging to a department")
    @ApiResponse(responseCode = "200", description = "Students retrieved successfully")
    public List<Student> getStudentsByDepartment(
            @Parameter(description = "Department name", example = "CSE")
            @PathVariable String departmentName) {
        return studentService.getStudentsByDepartment(departmentName);
    }

    // Find students by name
    @GetMapping("/name/{studentName}")
    @Operation(summary = "Find Students By Name",
            description = "Search students using their name")
    @ApiResponse(responseCode = "200", description = "Search completed successfully")
    public List<Student> getStudentsByName(
            @Parameter(description = "Student name", example = "Sathvika")
            @PathVariable String studentName) {
        return studentService.getStudentsByName(studentName);
    }

    // Find students by marks
    @GetMapping("/marks/{marks}")
    @Operation(summary = "Find Students By Marks",
            description = "Find students with marks greater than the given value")
    @ApiResponse(responseCode = "200", description = "Search completed successfully")
    public List<Student> getStudentsByMarks(
            @Parameter(description = "Minimum marks", example = "80")
            @PathVariable double marks) {
        return studentService.getStudentsByMarks(marks);
    }

    // Pagination
    @GetMapping("/page")
    @Operation(summary = "Get Students By Pagination",
            description = "Retrieve students page by page")
    @ApiResponse(responseCode = "200", description = "Page retrieved successfully")
    public Page<Student> getStudentsByPage(
            @Parameter(description = "Page number starting from 0", example = "0")
            @RequestParam int page,

            @Parameter(description = "Number of students per page", example = "5")
            @RequestParam int size) {
        return studentService.getStudentsByPage(page, size);
    }

    // Sort by name
    @GetMapping("/sort/name")
    @Operation(summary = "Sort Students By Name",
            description = "Sort students in ascending order of name")
    @ApiResponse(responseCode = "200", description = "Students sorted successfully")
    public List<Student> sortStudentsByName() {
        return studentService.sortStudentsByName();
    }

    // Sort by marks
    @GetMapping("/sort/marks")
    @Operation(summary = "Sort Students By Marks",
            description = "Sort students in ascending order of marks")
    @ApiResponse(responseCode = "200", description = "Students sorted successfully")
    public List<Student> sortStudentsByMarks() {
        return studentService.sortStudentsByMarks();
    }

    // JPQL: Find by marks
    @GetMapping("/jpql/marks/{marks}")
    @Operation(summary = "JPQL Search By Marks",
            description = "Find students with marks greater than the given value using JPQL")
    @ApiResponse(responseCode = "200", description = "Search completed successfully")
    public List<Student> getStudentsByMarksJPQL(
            @Parameter(description = "Minimum marks", example = "80")
            @PathVariable double marks) {
        return studentService.getStudentsWithMarksGreaterThan(marks);
    }

    // JPQL: Find by department
    @GetMapping("/jpql/department/{departmentName}")
    @Operation(summary = "JPQL Search By Department",
            description = "Find students by department using JPQL")
    @ApiResponse(responseCode = "200", description = "Search completed successfully")
    public List<Student> getStudentsByDepartmentJPQL(
            @Parameter(description = "Department name", example = "CSE")
            @PathVariable String departmentName) {
        return studentService.getStudentsByDepartmentJPQL(departmentName);
    }

    // JPQL: Find by name
    @GetMapping("/jpql/name/{name}")
    @Operation(summary = "JPQL Search By Name",
            description = "Find students by name using JPQL")
    @ApiResponse(responseCode = "200", description = "Search completed successfully")
    public List<Student> getStudentsByNameJPQL(
            @Parameter(description = "Student name", example = "Sathvika")
            @PathVariable String name) {
        return studentService.getStudentsByNameJPQL(name);
    }
}
