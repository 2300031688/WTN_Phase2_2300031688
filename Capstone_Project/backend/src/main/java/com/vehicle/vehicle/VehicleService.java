package com.vehicle.vehicle;
import com.vehicle.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import java.util.List;
@Service
public class VehicleService {
    private final VehicleRepository repo;
    public VehicleService(VehicleRepository repo) { this.repo = repo; }
    public List<Vehicle> getAll() { return repo.findAll(); }
    public Vehicle getById(Long id) {
        return repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Vehicle not found"));
    }
    public Vehicle create(Vehicle v) { v.setAvailable(true); return repo.save(v); }
    public Vehicle update(Long id, Vehicle v) {
        Vehicle e = getById(id);
        e.setBrand(v.getBrand()); e.setModel(v.getModel());
        e.setVehicleNumber(v.getVehicleNumber()); e.setType(v.getType());
        e.setPricePerDay(v.getPricePerDay()); e.setImageUrl(v.getImageUrl());
        return repo.save(e);
    }
    public void delete(Long id) { repo.deleteById(id); }
    public Vehicle setAvailability(Long id, boolean available) {
        Vehicle v = getById(id); v.setAvailable(available); return repo.save(v);
    }
}
