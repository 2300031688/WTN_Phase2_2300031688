package com.vehicle.booking;
import com.vehicle.notification.NotificationService;
import com.vehicle.vehicle.Vehicle;
import com.vehicle.vehicle.VehicleService;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class BookingService {
    private final BookingRepository repo;
    private final VehicleService vehicleService;
    private final NotificationService notification;

    public BookingService(BookingRepository repo, VehicleService vehicleService, NotificationService notification) {
        this.repo = repo;
        this.vehicleService = vehicleService;
        this.notification = notification;
    }

    public Booking create(Booking b) {
        Vehicle v = vehicleService.getById(b.getVehicleId());
        if (!Boolean.TRUE.equals(v.getAvailable()))
            throw new RuntimeException("Vehicle is not available");
        long days = ChronoUnit.DAYS.between(b.getStartDate(), b.getEndDate());
        if (days <= 0) throw new RuntimeException("End date must be after start date");
        BigDecimal total = v.getPricePerDay().multiply(BigDecimal.valueOf(days));
        b.setTotalAmount(total);
        b.setStatus("BOOKED");
        vehicleService.setAvailability(v.getId(), false);
        Booking saved = repo.save(b);
        notification.sendBookingConfirmation(saved);
        return saved;
    }

    public Booking getById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Booking not found"));
    }

    public List<Booking> byUser(Long userId) { return repo.findByUserId(userId); }
    public List<Booking> getAll() { return repo.findAll(); }

    public Booking cancel(Long id, String reason) {
        Booking b = getById(id);
        if ("CANCELLED".equalsIgnoreCase(b.getStatus())) {
            throw new RuntimeException("Booking is already cancelled");
        }
        b.setStatus("CANCELLED");
        b.setCancelReason(reason == null || reason.isBlank() ? null : reason.trim());
        vehicleService.setAvailability(b.getVehicleId(), true);
        return repo.save(b);
    }
}
