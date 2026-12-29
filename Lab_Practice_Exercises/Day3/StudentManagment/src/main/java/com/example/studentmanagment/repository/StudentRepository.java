
package com.example.studentmanagment.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.studentmanagment.entity.Student;

public interface StudentRepository
        extends JpaRepository<Student, Integer> {

    // Derived query methods

    List<Student> findByDepartment_DepartmentName(String departmentName);

    List<Student> findByStudentName(String studentName);

    List<Student> findByMarksGreaterThan(double marks);


    // JPQL Query 1: Find students with marks greater than given marks

    @Query("SELECT s FROM Student s WHERE s.marks > :marks")
    List<Student> findStudentsWithMarksGreaterThan(
            @Param("marks") double marks);


    // JPQL Query 2: Find students by department name

    @Query("SELECT s FROM Student s WHERE s.department.departmentName = :departmentName")
    List<Student> findStudentsByDepartment(
            @Param("departmentName") String departmentName);


    // JPQL Query 3: Find students by student name

    @Query("SELECT s FROM Student s WHERE s.studentName = :name")
    List<Student> findStudentsByName(
            @Param("name") String name);
}
