
package com.example.studentmanagment.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.studentmanagment.entity.Student;

public interface StudentRepository extends JpaRepository<Student, Integer> {

    List<Student> findByDepartment_DepartmentName(String departmentName);

    List<Student> findByStudentName(String studentName);

    List<Student> findByMarksGreaterThan(double marks);

    @Query("SELECT s FROM Student s WHERE s.marks > :marks")
    List<Student> findStudentsWithMarksGreaterThan(
            @Param("marks") double marks);

    @Query("SELECT s FROM Student s WHERE s.department.departmentName = :departmentName")
    List<Student> findStudentsByDepartment(
            @Param("departmentName") String departmentName);

    @Query("SELECT s FROM Student s WHERE s.studentName = :name")
    List<Student> findStudentsByName(
            @Param("name") String name);

    boolean existsByEmail(String email);
}
