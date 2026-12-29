
package com.example.studentmanagment.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.studentmanagment.entity.Marks;

public interface MarksRepository
        extends JpaRepository<Marks, Integer> {
}
