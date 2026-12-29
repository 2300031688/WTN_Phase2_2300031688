
package com.example.studentmanagment.service;

import java.util.*;

import org.springframework.stereotype.Service;

import com.example.studentmanagment.entity.Student;

@Service
public class StudentService {

    private Map<Integer, Student> students = new LinkedHashMap<>();

    // Add student
    public Student addStudent(Student student) {
        students.put(student.getStudentId(), student);
        return student;
    }

    // Get all students
    public List<Student> getAllStudents() {
        return new ArrayList<>(students.values());
    }

    // Get student by ID
    public Student getStudentById(int id) {
        return students.get(id);
    }

    // Update student
    public Student updateStudent(int id, Student student) {
        if (!students.containsKey(id)) {
            return null;
        }

        student.setStudentId(id);
        students.put(id, student);
        return student;
    }

    // Delete student
    public boolean deleteStudent(int id) {
        if (!students.containsKey(id)) {
            return false;
        }

        students.remove(id);
        return true;
    }
}
