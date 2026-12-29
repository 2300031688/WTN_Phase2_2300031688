
package com.example.studentmanagment.controller;

import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import com.example.studentmanagment.controller.StudentController;
import com.example.studentmanagment.entity.Student;
import com.example.studentmanagment.service.StudentService;
import com.example.studentmanagment.exception.GlobalExceptionHandler;
import com.example.studentmanagment.exception.StudentNotFoundException;

import static org.mockito.Mockito.*;
import static org.mockito.ArgumentMatchers.any;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(StudentController.class)
@Import(GlobalExceptionHandler.class)
class StudentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private StudentService studentService;

    // Test POST: Create student
    @Test
    void testCreateStudent() throws Exception {

        when(studentService.saveStudent(any(Student.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        mockMvc.perform(post("/students")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                        "studentName": "Sathvika",
                        "email": "sathvika@gmail.com",
                        "marks": 95
                    }
                    """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentName").value("Sathvika"))
                .andExpect(jsonPath("$.email").value("sathvika@gmail.com"));
    }

    // Test GET: Retrieve student
    @Test
    void testGetStudentById() throws Exception {

        Student student = new Student();
        student.setStudentId(1);
        student.setStudentName("Sathvika");
        student.setEmail("sathvika@gmail.com");
        student.setMarks(95);

        when(studentService.getStudentById(1))
                .thenReturn(student);

        mockMvc.perform(get("/students/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.studentId").value(1))
                .andExpect(jsonPath("$.studentName").value("Sathvika"));
    }

    // Test GET: Student not found
    @Test
    void testStudentNotFound() throws Exception {

        when(studentService.getStudentById(999))
                .thenThrow(new StudentNotFoundException(
                    "Student not found with ID: 999"));

        mockMvc.perform(get("/students/999"))
                .andExpect(status().isNotFound())
                .andExpect(content().string(
                    "Student not found with ID: 999"));
    }

    // Test DELETE: Delete student
    @Test
    void testDeleteStudent() throws Exception {

        doNothing().when(studentService).deleteStudent(1);

        mockMvc.perform(delete("/students/1"))
                .andExpect(status().isOk())
                .andExpect(content().string(
                    "Student deleted successfully"));

        verify(studentService).deleteStudent(1);
    }

    // Test validation: Invalid email
    @Test
    void testInvalidEmail() throws Exception {

        mockMvc.perform(post("/students")
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                    {
                        "studentName": "Sathvika",
                        "email": "wrongemail",
                        "marks": 95
                    }
                    """))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.email").value(
                    "Enter a valid email"));
    }
}
