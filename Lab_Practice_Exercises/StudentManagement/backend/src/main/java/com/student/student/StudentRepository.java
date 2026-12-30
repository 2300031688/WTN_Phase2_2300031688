package com.student.student;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {
    List<Student> findByDepartmentIgnoreCase(String department);
    List<Student> findByStudentNameContainingIgnoreCase(String name);
    List<Student> findByMarksGreaterThan(Double marks);
}
