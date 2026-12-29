package com.example.studentmanagment.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.studentmanagment.entity.Student;

public interface StudentRepository extends JpaRepository<Student, Integer> {

    // Find students by department
    List<Student> findByDepartment(String department);

    // Find students by name
    List<Student> findByStudentName(String studentName);

    // Find students whose marks are greater than given marks
    List<Student> findByMarksGreaterThan(double marks);
}