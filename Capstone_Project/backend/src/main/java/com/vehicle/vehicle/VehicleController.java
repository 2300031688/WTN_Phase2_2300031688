package com.vehicle.vehicle;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/api/vehicles")
public class VehicleController {
    private final VehicleService service;
    public VehicleController(VehicleService service) { this.service = service; }
    @GetMapping public List<Vehicle> getAll() { return service.getAll(); }
    @GetMapping("/{id}") public Vehicle getById(@PathVariable Long id) { return service.getById(id); }
    @PostMapping public Vehicle create(@RequestBody Vehicle v) { return service.create(v); }
    @PutMapping("/{id}") public Vehicle update(@PathVariable Long id, @RequestBody Vehicle v) { return service.update(id, v); }
    @DeleteMapping("/{id}") public void delete(@PathVariable Long id) { service.delete(id); }
    @PutMapping("/{id}/availability")
    public Vehicle setAvailability(@PathVariable Long id, @RequestParam boolean available) {
        return service.setAvailability(id, available);
    }
}
