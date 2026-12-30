package com.student.faculty;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/faculty")
public class FacultyController {
    private final FacultyRepository repo;
    public FacultyController(FacultyRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Faculty> getAll() { return repo.findAll(); }

    @PostMapping
    public Faculty create(@RequestBody Faculty f) { return repo.save(f); }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { repo.deleteById(id); }
}
