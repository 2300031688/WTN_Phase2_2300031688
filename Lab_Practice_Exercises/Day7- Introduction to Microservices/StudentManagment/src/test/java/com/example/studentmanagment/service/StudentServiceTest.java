
package com.example.studentmanagment.service;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.example.studentmanagment.entity.Student;
import com.example.studentmanagment.repository.StudentRepository;
import com.example.studentmanagment.exception.StudentNotFoundException;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentService studentService;

    // Exercise 1: Student creation
    @Test
    void testCreateStudent() {

        Student student = new Student();
        student.setStudentName("Sathvika");
        student.setEmail("sathvika@gmail.com");
        student.setMarks(95);

        when(studentRepository.existsByEmail("sathvika@gmail.com"))
                .thenReturn(false);

        when(studentRepository.save(student))
                .thenReturn(student);

        Student result = studentService.saveStudent(student);

        assertNotNull(result);
        assertEquals("Sathvika", result.getStudentName());
        assertEquals("sathvika@gmail.com", result.getEmail());

        verify(studentRepository).save(student);
    }

    // Exercise 2: Student retrieval
    @Test
    void testGetStudentById() {

        Student student = new Student();
        student.setStudentId(1);
        student.setStudentName("Sathvika");

        when(studentRepository.findById(1))
                .thenReturn(Optional.of(student));

        Student result = studentService.getStudentById(1);

        assertNotNull(result);
        assertEquals(1, result.getStudentId());
        assertEquals("Sathvika", result.getStudentName());

        verify(studentRepository).findById(1);
    }

    // Exercise 3: Student not found
    @Test
    void testStudentNotFound() {

        when(studentRepository.findById(999))
                .thenReturn(Optional.empty());

        assertThrows(
            StudentNotFoundException.class,
            () -> studentService.getStudentById(999)
        );

        verify(studentRepository).findById(999);
    }

    // Exercise 4: Student deletion
    @Test
    void testDeleteStudent() {

        Student student = new Student();
        student.setStudentId(1);
        student.setStudentName("Sathvika");

        when(studentRepository.findById(1))
                .thenReturn(Optional.of(student));

        studentService.deleteStudent(1);

        verify(studentRepository).delete(student);
    }
}
