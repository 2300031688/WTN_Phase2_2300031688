package com.student.student;
import com.student.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class StudentService {
    private final StudentRepository repo;
    public StudentService(StudentRepository repo) { this.repo = repo; }

    public List<Student> getAll() { return repo.findAll(); }
    public Student getById(Long id) {
        return repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Student not found"));
    }

    public Student create(Student s) {
        if (s.getMarks() != null && (s.getMarks() < 0 || s.getMarks() > 100))
            throw new RuntimeException("Marks must be between 0 and 100");
        return repo.save(s);
    }

    public Student update(Long id, Student s) {
        Student e = getById(id);
        e.setStudentId(s.getStudentId());
        e.setStudentName(s.getStudentName());
        e.setDepartment(s.getDepartment());
        e.setEmail(s.getEmail());
        e.setMarks(s.getMarks());
        return repo.save(e);
    }

    public void delete(Long id) { repo.deleteById(id); }
}
