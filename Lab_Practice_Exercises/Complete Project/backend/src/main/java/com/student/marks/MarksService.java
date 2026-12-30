package com.student.marks;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class MarksService {
    private final MarksRepository repo;
    public MarksService(MarksRepository repo) { this.repo = repo; }

    public List<Marks> getAll() { return repo.findAll(); }
    public Marks create(Marks m) {
        double total = (m.getInternalMarks() == null ? 0 : m.getInternalMarks())
                     + (m.getExternalMarks() == null ? 0 : m.getExternalMarks());
        m.setTotal(total);
        return repo.save(m);
    }
}
