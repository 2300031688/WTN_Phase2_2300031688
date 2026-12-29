package com.vehicle.booking;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {
    private final BookingService service;
    public BookingController(BookingService service) { this.service = service; }

    @PostMapping
    public Booking create(@RequestBody Booking b) { return service.create(b); }

    @GetMapping("/{id}")
    public Booking getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @GetMapping("/user/{userId}")
    public List<Booking> byUser(@PathVariable Long userId) { return service.byUser(userId); }

    @GetMapping
    public List<Booking> getAll() { return service.getAll(); }

    @PutMapping("/{id}/cancel")
    public Booking cancel(@PathVariable Long id,
                          @RequestParam(value = "reason", required = false) String reason) {
        return service.cancel(id, reason);
    }
}
