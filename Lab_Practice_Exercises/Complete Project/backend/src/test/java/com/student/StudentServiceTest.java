package com.student;

import com.student.student.Student;
import com.student.student.StudentRepository;
import com.student.student.StudentService;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@SpringBootTest
class StudentServiceTest {

    @Mock
    StudentRepository repo;

    @InjectMocks
    StudentService service;

    @Test
    void testCreateStudent() {
        Student s = new Student();
        s.setStudentId(2300031688L);
        s.setStudentName("Sathvika");
        s.setMarks(85.0);

        when(repo.save(s)).thenReturn(s);
        Student saved = repo.save(s);
        assertEquals("Sathvika", saved.getStudentName());
    }
}
