package com.vehicle.user;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserRepository repo;
    public UserController(UserRepository repo) { this.repo = repo; }

    @GetMapping("/{id}")
    public ResponseEntity<?> getById(@PathVariable Long id) {
        return repo.findById(id)
            .<ResponseEntity<?>>map(u -> ResponseEntity.ok(Map.of(
                "id", u.getId(),
                "fullName", u.getFullName() == null ? "" : u.getFullName(),
                "email", u.getEmail(),
                "phone", u.getPhone() == null ? "" : u.getPhone(),
                "role", u.getRole()
            )))
            .orElseGet(() -> ResponseEntity.status(404).body(Map.of("message", "User not found")));
    }
}
