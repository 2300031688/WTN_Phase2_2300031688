package com.student.fee;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/fees")
public class FeeController {
    private final FeeRepository repo;
    public FeeController(FeeRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Fee> getAll() { return repo.findAll(); }

    @PostMapping
    public Fee create(@RequestBody Fee f) {
        double total = f.getTotalFee() == null ? 0 : f.getTotalFee();
        double paid = f.getPaidAmount() == null ? 0 : f.getPaidAmount();
        double due = Math.max(0, total - paid);
        f.setDueAmount(due);
        if (due == 0 && total > 0) f.setStatus("PAID");
        else if (paid > 0) f.setStatus("PARTIAL");
        else f.setStatus("PENDING");
        if ("PAID".equals(f.getStatus()) && f.getPaidAt() == null)
            f.setPaidAt(LocalDateTime.now());
        return repo.save(f);
    }

    @PutMapping("/{id}/pay")
    public Fee pay(@PathVariable Long id, @RequestParam Double amount) {
        Fee f = repo.findById(id).orElseThrow(() -> new RuntimeException("Fee not found"));
        double newPaid = (f.getPaidAmount() == null ? 0 : f.getPaidAmount()) + amount;
        double due = Math.max(0, f.getTotalFee() - newPaid);
        f.setPaidAmount(newPaid);
        f.setDueAmount(due);
        f.setStatus(due == 0 ? "PAID" : "PARTIAL");
        if (due == 0) f.setPaidAt(LocalDateTime.now());
        return repo.save(f);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { repo.deleteById(id); }
}
