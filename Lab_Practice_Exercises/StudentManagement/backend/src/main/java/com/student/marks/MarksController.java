package com.student.marks;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/marks")
public class MarksController {
    private final MarksService service;
    public MarksController(MarksService service) { this.service = service; }

    @GetMapping public List<Marks> getAll() { return service.getAll(); }
    @PostMapping public Marks create(@RequestBody Marks m) { return service.create(m); }
}
