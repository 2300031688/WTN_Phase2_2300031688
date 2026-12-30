package com.example.studentmanagment.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.studentmanagment.entity.Student;
import com.example.studentmanagment.service.StudentService;

@RestController
@RequestMapping("/students")
public class StudentController {

    @Autowired
    private StudentService studentService;

    @PostMapping
    public Student saveStudent(@RequestBody Student student) {
        return studentService.saveStudent(student);
    }

    @GetMapping
    public List<Student> getAllStudents() {
        return studentService.getAllStudents();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable int id) {

        Optional<Student> student = studentService.getStudentById(id);

        if (student.isPresent()) {
            return ResponseEntity.ok(student.get());
        }

        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable int id) {

        if (studentService.getStudentById(id).isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        studentService.deleteStudent(id);

        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}")
public ResponseEntity<Student> updateStudent(@PathVariable int id, @RequestBody Student updatedStudent) {
    Optional<Student> existingStudent = studentService.getStudentById(id);

    if (existingStudent.isEmpty()) {
        return ResponseEntity.notFound().build();
    }

    Student student = existingStudent.get();
    student.setStudentName(updatedStudent.getStudentName());
    student.setDepartment(updatedStudent.getDepartment());
    student.setEmail(updatedStudent.getEmail());
    student.setMarks(updatedStudent.getMarks());

    return ResponseEntity.ok(studentService.saveStudent(student));
}

    // Find by department
@GetMapping("/department/{department}")
public List<Student> getByDepartment(@PathVariable String department) {
    return studentService.getStudentsByDepartment(department);
}

// Find by student name
@GetMapping("/name/{studentName}")
public List<Student> getByName(@PathVariable String studentName) {
    return studentService.getStudentsByName(studentName);
}

// Find by marks greater than
@GetMapping("/marks/{marks}")
public List<Student> getByMarks(@PathVariable double marks) {
    return studentService.getStudentsByMarks(marks);
}
}