package com.example.studentmanagment.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.studentmanagment.entity.Department;

public interface DepartmentRepository
        extends JpaRepository<Department, Integer> {
}